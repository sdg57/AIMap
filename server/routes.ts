import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage.js";
import { insertAnalysisSchema, insertPlaybookSchema, insertChatMessageSchema, type Audience } from "@shared/schema";
import { analysisEngine } from "./services/analysisEngine.js";
import { playbookEngine } from "./services/playbookEngine.js";
import { openaiService } from "./services/openai.js";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create new analysis
  app.post("/api/analyses", async (req, res) => {
    try {
      const { companyName } = insertAnalysisSchema.parse(req.body);
      
      // Check for existing completed analysis
      const existing = await storage.getAnalysesByCompany(companyName);
      const completedAnalysis = existing.find(a => a.status === 'completed');
      
      if (completedAnalysis) {
        return res.json(completedAnalysis);
      }

      // Create new analysis
      const analysis = await storage.createAnalysis({ companyName });
      
      // Start analysis in background
      analysisEngine.runFullAnalysis(analysis.id, companyName).catch(console.error);
      
      res.json(analysis);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Get analysis by ID
  app.get("/api/analyses/:id", async (req, res) => {
    try {
      const analysis = await storage.getAnalysis(req.params.id);
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Get analyses by company name
  app.get("/api/analyses/company/:companyName", async (req, res) => {
    try {
      const analyses = await storage.getAnalysesByCompany(req.params.companyName);
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Customer Success Playbook Routes

  // Create new playbook
  app.post("/api/playbooks", async (req, res) => {
    try {
      const { companyName, productName, audience } = insertPlaybookSchema.parse(req.body);
      
      // Create new playbook
      const playbook = await storage.createPlaybook({ companyName, productName, audience });
      
      // Start playbook generation in background
      playbookEngine.runFullPlaybook(playbook.id, companyName, productName, audience as Audience).catch(console.error);
      
      res.json(playbook);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Get playbooks with optional filters
  app.get("/api/playbooks", async (req, res) => {
    try {
      const { companyName, productName, audience } = req.query;
      const playbooks = await storage.getPlaybooks({
        companyName: companyName as string,
        productName: productName as string,
        audience: audience as string,
      });
      res.json(playbooks);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Get playbook by ID
  app.get("/api/playbooks/:id", async (req, res) => {
    try {
      const playbook = await storage.getPlaybook(req.params.id);
      if (!playbook) {
        return res.status(404).json({ error: "Playbook not found" });
      }
      res.json(playbook);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Get chat messages for a playbook
  app.get("/api/playbooks/:id/chat", async (req, res) => {
    try {
      const playbook = await storage.getPlaybook(req.params.id);
      if (!playbook) {
        return res.status(404).json({ error: "Playbook not found" });
      }

      // Find the latest chat session for this playbook
      const latestSession = await storage.getLatestChatSession(req.params.id);
      if (!latestSession) {
        return res.json([]); // No chat history yet
      }

      const messages = await storage.getChatMessages(latestSession.id);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Send chat message for playbook refinement
  app.post("/api/playbooks/:id/chat", async (req, res) => {
    try {
      const { content: message } = insertChatMessageSchema.pick({ content: true }).parse(req.body);
      const playbookId = req.params.id;
      
      const playbook = await storage.getPlaybook(playbookId);
      if (!playbook) {
        return res.status(404).json({ error: "Playbook not found" });
      }

      // Find or create chat session for this playbook
      let chatSession = await storage.getLatestChatSession(playbookId);
      if (!chatSession) {
        chatSession = await storage.createChatSession({ playbookId });
      }

      // Save user message
      await storage.createChatMessage({
        sessionId: chatSession.id,
        role: "user",
        content: message,
        metadata: null,
      });

      // Get chat history
      const chatHistory = await storage.getChatMessages(chatSession.id);

      // Generate AI response using playbook context
      const playbookContext = JSON.stringify({
        summary: playbook.summary,
        actionItems: playbook.actionItems,
        trainingPlan: playbook.trainingPlan,
        successMetrics: playbook.successMetrics,
        phases: playbook.phases,
        companyName: playbook.companyName,
        productName: playbook.productName,
        audience: playbook.audience,
      });

      const assistantMessage = await openaiService.runPlaybookChat(
        playbookContext,
        chatHistory.map(msg => ({ role: msg.role, content: msg.content })),
        message
      );

      // Save assistant response
      await storage.createChatMessage({
        sessionId: chatSession.id,
        role: "assistant",
        content: assistantMessage,
        metadata: null,
      });

      res.json({ assistantMessage });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
