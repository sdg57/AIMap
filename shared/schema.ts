import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Audience enum for customer success playbooks
export const audienceSchema = z.enum([
  "Finance", 
  "HR", 
  "Operations", 
  "IT", 
  "Supply Chain", 
  "Customer Experience", 
  "Product Management"
]);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const analyses = pgTable("analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  status: text("status").notNull().default("pending"), // pending, processing, completed, failed
  collectorData: jsonb("collector_data"),
  companyProfile: jsonb("company_profile"),
  opportunities: jsonb("opportunities"),
  scores: jsonb("scores"),
  evidence: jsonb("evidence"),
  summary: jsonb("summary"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const playbooks = pgTable("playbooks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  productName: text("product_name").notNull(),
  audience: text("audience").notNull(), // Finance, HR, Operations, IT, Supply Chain, Customer Experience, Product Management
  status: text("status").notNull().default("pending"), // pending, processing, completed, failed
  companyProfile: jsonb("company_profile"),
  productProfile: jsonb("product_profile"),
  summary: text("summary"),
  actionItems: jsonb("action_items"),
  trainingPlan: jsonb("training_plan"),
  successMetrics: jsonb("success_metrics"),
  phases: jsonb("phases"),
  evidence: jsonb("evidence"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const chatSessions = pgTable("chat_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playbookId: varchar("playbook_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  role: text("role").notNull(), // user, assistant, system
  content: text("content").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertAnalysisSchema = createInsertSchema(analyses).pick({
  companyName: true,
});

export const insertPlaybookSchema = createInsertSchema(playbooks).pick({
  companyName: true,
  productName: true,
  audience: true,
});

export const insertChatSessionSchema = createInsertSchema(chatSessions).pick({
  playbookId: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).pick({
  sessionId: true,
  role: true,
  content: true,
  metadata: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Analysis = typeof analyses.$inferSelect;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;
export type Playbook = typeof playbooks.$inferSelect;
export type InsertPlaybook = z.infer<typeof insertPlaybookSchema>;
export type ChatSession = typeof chatSessions.$inferSelect;
export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

// Analysis-specific schemas
export const opportunitySchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.enum(["CX", "EE", "OA"]),
  impact: z.number().min(1).max(5),
  effort: z.number().min(1).max(5),
  readiness: z.number().min(1).max(5),
  fit: z.number().min(1).max(5),
  rationale: z.string(),
  explanation: z.string(),
});

export const evidenceSourceSchema = z.object({
  title: z.string(),
  url: z.string(),
  date: z.string(),
  relevance: z.string(),
});

export const companyProfileSchema = z.object({
  description: z.string(),
  keywords: z.array(z.string()),
});

export type Opportunity = z.infer<typeof opportunitySchema>;
export type EvidenceSource = z.infer<typeof evidenceSourceSchema>;
export type CompanyProfile = z.infer<typeof companyProfileSchema>;

// Customer Success Playbook-specific schemas
export const actionItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  ownerRole: z.string(),
  timelineWeeks: z.number(),
  dependencies: z.array(z.string()).optional(),
});

export const trainingModuleSchema = z.object({
  title: z.string(),
  objectives: z.array(z.string()),
  format: z.string(), // "online", "workshop", "documentation", etc.
  duration: z.string(),
  resources: z.array(z.string()),
});

export const trainingPlanSchema = z.object({
  roles: z.array(z.string()),
  modules: z.array(trainingModuleSchema),
});

export const successMetricSchema = z.object({
  name: z.string(),
  type: z.enum(["adoption", "engagement", "business"]),
  target: z.string(),
  measurement: z.string(),
});

export const phaseSchema = z.object({
  name: z.string(),
  weeks: z.number(),
  goals: z.array(z.string()),
  tasks: z.array(z.string()),
});

export const productProfileSchema = z.object({
  features: z.array(z.string()),
  integrations: z.array(z.string()),
  personas: z.array(z.string()),
});

export type ActionItem = z.infer<typeof actionItemSchema>;
export type TrainingModule = z.infer<typeof trainingModuleSchema>;
export type TrainingPlan = z.infer<typeof trainingPlanSchema>;
export type SuccessMetric = z.infer<typeof successMetricSchema>;
export type Phase = z.infer<typeof phaseSchema>;
export type ProductProfile = z.infer<typeof productProfileSchema>;
export type Audience = z.infer<typeof audienceSchema>;

// Type guard functions for safely casting JSONB unknown types
export function isPhaseArray(value: unknown): value is Phase[] {
  if (!Array.isArray(value)) return false;
  return value.every(item => {
    try {
      phaseSchema.parse(item);
      return true;
    } catch {
      return false;
    }
  });
}

export function isActionItemArray(value: unknown): value is ActionItem[] {
  if (!Array.isArray(value)) return false;
  return value.every(item => {
    try {
      actionItemSchema.parse(item);
      return true;
    } catch {
      return false;
    }
  });
}

export function isTrainingPlan(value: unknown): value is TrainingPlan {
  try {
    trainingPlanSchema.parse(value);
    return true;
  } catch {
    return false;
  }
}

export function isSuccessMetricArray(value: unknown): value is SuccessMetric[] {
  if (!Array.isArray(value)) return false;
  return value.every(item => {
    try {
      successMetricSchema.parse(item);
      return true;
    } catch {
      return false;
    }
  });
}
