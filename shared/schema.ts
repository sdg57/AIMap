import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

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

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertAnalysisSchema = createInsertSchema(analyses).pick({
  companyName: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Analysis = typeof analyses.$inferSelect;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;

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
