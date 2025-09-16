import { 
  type User, 
  type InsertUser, 
  type Analysis, 
  type InsertAnalysis,
  type Playbook,
  type InsertPlaybook,
  type ChatSession,
  type InsertChatSession,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Analysis operations
  createAnalysis(analysis: InsertAnalysis): Promise<Analysis>;
  getAnalysis(id: string): Promise<Analysis | undefined>;
  updateAnalysis(id: string, updates: Partial<Analysis>): Promise<Analysis | undefined>;
  getAnalysesByCompany(companyName: string): Promise<Analysis[]>;
  
  // Playbook operations
  createPlaybook(playbook: InsertPlaybook): Promise<Playbook>;
  getPlaybook(id: string): Promise<Playbook | undefined>;
  updatePlaybook(id: string, updates: Partial<Playbook>): Promise<Playbook | undefined>;
  getPlaybooks(filters?: { companyName?: string; productName?: string; audience?: string }): Promise<Playbook[]>;
  
  // Chat operations
  createChatSession(chatSession: InsertChatSession): Promise<ChatSession>;
  getChatSession(id: string): Promise<ChatSession | undefined>;
  getChatSessionsByPlaybookId(playbookId: string): Promise<ChatSession[]>;
  getLatestChatSession(playbookId: string): Promise<ChatSession | undefined>;
  getChatMessages(sessionId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private analyses: Map<string, Analysis>;
  private playbooks: Map<string, Playbook>;
  private chatSessions: Map<string, ChatSession>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.analyses = new Map();
    this.playbooks = new Map();
    this.chatSessions = new Map();
    this.chatMessages = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createAnalysis(insertAnalysis: InsertAnalysis): Promise<Analysis> {
    const id = randomUUID();
    const now = new Date();
    const analysis: Analysis = {
      ...insertAnalysis,
      id,
      status: "pending",
      collectorData: null,
      companyProfile: null,
      opportunities: null,
      scores: null,
      evidence: null,
      summary: null,
      createdAt: now,
      updatedAt: now,
    };
    this.analyses.set(id, analysis);
    return analysis;
  }

  async getAnalysis(id: string): Promise<Analysis | undefined> {
    return this.analyses.get(id);
  }

  async updateAnalysis(id: string, updates: Partial<Analysis>): Promise<Analysis | undefined> {
    const existing = this.analyses.get(id);
    if (!existing) return undefined;
    
    const updated: Analysis = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.analyses.set(id, updated);
    return updated;
  }

  async getAnalysesByCompany(companyName: string): Promise<Analysis[]> {
    return Array.from(this.analyses.values()).filter(
      (analysis) => analysis.companyName.toLowerCase() === companyName.toLowerCase()
    );
  }

  // Playbook operations
  async createPlaybook(insertPlaybook: InsertPlaybook): Promise<Playbook> {
    const id = randomUUID();
    const now = new Date();
    const playbook: Playbook = {
      ...insertPlaybook,
      id,
      status: "pending",
      companyProfile: null,
      productProfile: null,
      summary: null,
      actionItems: null,
      trainingPlan: null,
      successMetrics: null,
      phases: null,
      evidence: null,
      createdAt: now,
      updatedAt: now,
    };
    this.playbooks.set(id, playbook);
    return playbook;
  }

  async getPlaybook(id: string): Promise<Playbook | undefined> {
    return this.playbooks.get(id);
  }

  async updatePlaybook(id: string, updates: Partial<Playbook>): Promise<Playbook | undefined> {
    const existing = this.playbooks.get(id);
    if (!existing) return undefined;
    
    const updated: Playbook = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.playbooks.set(id, updated);
    return updated;
  }

  async getPlaybooks(filters?: { companyName?: string; productName?: string; audience?: string }): Promise<Playbook[]> {
    let playbooks = Array.from(this.playbooks.values());
    
    if (filters?.companyName) {
      playbooks = playbooks.filter(p => p.companyName.toLowerCase().includes(filters.companyName!.toLowerCase()));
    }
    if (filters?.productName) {
      playbooks = playbooks.filter(p => p.productName.toLowerCase().includes(filters.productName!.toLowerCase()));
    }
    if (filters?.audience) {
      playbooks = playbooks.filter(p => p.audience === filters.audience);
    }
    
    return playbooks;
  }

  // Chat operations
  async createChatSession(insertChatSession: InsertChatSession): Promise<ChatSession> {
    const id = randomUUID();
    const now = new Date();
    const chatSession: ChatSession = {
      ...insertChatSession,
      id,
      createdAt: now,
    };
    this.chatSessions.set(id, chatSession);
    return chatSession;
  }

  async getChatSession(id: string): Promise<ChatSession | undefined> {
    return this.chatSessions.get(id);
  }

  async getChatMessages(sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(message => message.sessionId === sessionId)
      .sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
  }

  async getChatSessionsByPlaybookId(playbookId: string): Promise<ChatSession[]> {
    return Array.from(this.chatSessions.values())
      .filter(session => session.playbookId === playbookId)
      .sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
  }

  async getLatestChatSession(playbookId: string): Promise<ChatSession | undefined> {
    const sessions = await this.getChatSessionsByPlaybookId(playbookId);
    return sessions.length > 0 ? sessions[sessions.length - 1] : undefined;
  }

  async createChatMessage(insertChatMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const now = new Date();
    const message: ChatMessage = {
      ...insertChatMessage,
      id,
      metadata: insertChatMessage.metadata || null,
      createdAt: now,
    };
    this.chatMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
