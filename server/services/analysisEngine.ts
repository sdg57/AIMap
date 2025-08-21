import { openaiService } from './openai.js';
import { webScraperService } from './webScraper.js';
import { storage } from '../storage.js';
import type { Analysis } from '@shared/schema';

export class AnalysisEngine {
  async runFullAnalysis(analysisId: string, companyName: string): Promise<void> {
    try {
      // Update status to processing
      await storage.updateAnalysis(analysisId, { status: 'processing' });

      // Step 1: Web Research (Collector)
      console.log(`Starting web research for ${companyName}`);
      const scrapedPages = await webScraperService.searchCompanyPages(companyName);
      const webData = scrapedPages.map(page => 
        `${page.title} — ${page.url} — ${page.publishDate || 'N/A'} — ${page.content.substring(0, 500)}`
      ).join('\n\n');

      const collectorData = await openaiService.runCollector(companyName, webData);
      await storage.updateAnalysis(analysisId, { collectorData });

      // Step 2: Company Profile (Summarizer)
      console.log(`Creating company profile for ${companyName}`);
      const companyProfile = await openaiService.runSummarizer(companyName, collectorData);
      await storage.updateAnalysis(analysisId, { companyProfile });

      // Step 3: Opportunity Matching (Matcher)
      console.log(`Matching opportunities for ${companyName}`);
      const opportunityMatches = await openaiService.runMatcher(companyProfile);

      // Step 4: Scoring (Scorer)
      console.log(`Scoring opportunities for ${companyName}`);
      const scores = await openaiService.runScorer(opportunityMatches, companyProfile);
      
      // Combine opportunity matches with scores
      const opportunities = opportunityMatches.map(match => {
        const score = scores.find(s => s.title === match.title);
        return {
          id: match.id,
          title: match.title,
          description: match.explanation,
          category: this.mapCategory(match.category),
          impact: score?.impact || 3,
          effort: score?.effort || 3,
          readiness: score?.readiness || 3,
          fit: score?.fit || 3,
          rationale: score?.rationale || '',
          explanation: match.explanation,
        };
      });

      await storage.updateAnalysis(analysisId, { opportunities, scores });

      // Step 5: Evidence (Citations)
      console.log(`Gathering evidence for ${companyName}`);
      const evidence = await openaiService.runCitations(collectorData, opportunityMatches);
      await storage.updateAnalysis(analysisId, { evidence });

      // Step 6: Synthesis (Presenter)
      console.log(`Creating executive summary for ${companyName}`);
      const topOpportunities = this.getTopOpportunities(scores);
      const summary = await openaiService.runPresenter(companyProfile, scores, topOpportunities);
      await storage.updateAnalysis(analysisId, { summary });

      // Mark as completed
      await storage.updateAnalysis(analysisId, { status: 'completed' });

      console.log(`Analysis completed for ${companyName}`);
    } catch (error) {
      console.error(`Analysis failed for ${companyName}:`, error);
      await storage.updateAnalysis(analysisId, { 
        status: 'failed',
        summary: { error: error instanceof Error ? error.message : 'Unknown error' }
      });
    }
  }

  private mapCategory(category: string): "CX" | "EE" | "OA" {
    if (category.includes('CX') || category.toLowerCase().includes('customer')) return 'CX';
    if (category.includes('EE') || category.toLowerCase().includes('employee')) return 'EE';
    return 'OA';
  }

  private getTopOpportunities(scores: any[]): any[] {
    // Calculate overall score and sort
    return scores
      .map(score => ({
        ...score,
        overallScore: (score.impact + (6 - score.effort) + score.readiness + score.fit) / 4
      }))
      .sort((a, b) => b.overallScore - a.overallScore)
      .slice(0, 3);
  }
}

export const analysisEngine = new AnalysisEngine();
