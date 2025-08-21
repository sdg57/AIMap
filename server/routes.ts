import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage.js";
import { insertAnalysisSchema } from "@shared/schema";
import { analysisEngine } from "./services/analysisEngine.js";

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

  const httpServer = createServer(app);
  return httpServer;
}
