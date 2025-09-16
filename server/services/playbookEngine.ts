import { openaiService } from './openai.js';
import { webScraperService } from './webScraper.js';
import { storage } from '../storage.js';
import type { Playbook, Audience } from '@shared/schema';

export class PlaybookEngine {
  async runFullPlaybook(playbookId: string, companyName: string, productName: string, audience: Audience): Promise<void> {
    try {
      // Update status to processing
      await storage.updatePlaybook(playbookId, { status: 'processing' });

      // Step 1: Enhanced Company Research (including SEC 10-K filings)
      console.log(`Starting comprehensive company research for ${companyName}`);
      const enhancedCompanyData = await webScraperService.searchEnhancedCompanyData(companyName);
      
      // Combine web data and SEC filing data
      let webData = enhancedCompanyData.webPages.map(page => 
        `${page.title} — ${page.url} — ${page.publishDate || 'N/A'} — ${page.content.substring(0, 500)}`
      ).join('\n\n');

      // Store SEC filing data separately for explicit passing to OpenAI
      const secInsights = enhancedCompanyData.secFiling || null;
      console.log('SEC insights available:', !!secInsights);
      
      // Also add SEC data to web data for collector (backwards compatibility)
      if (secInsights) {
        const secData = `
SEC 10-K FILING ANALYSIS:
Business Strategy: ${secInsights.strategy}
Technology Investments: ${secInsights.technologyInvestments}
Board Priorities: ${secInsights.boardPriorities}
Risk Factors: ${secInsights.riskFactors}
Competitive Strengths: ${secInsights.competitiveStrengths}
Business Description: ${secInsights.businessDescription}
        `.trim();
        webData = `${webData}\n\n${secData}`;
      }

      const collectorData = await openaiService.runCollector(companyName, webData);
      console.log('Passing SEC insights to summarizer:', !!secInsights);
      const companyProfile = await openaiService.runSummarizer(companyName, collectorData, secInsights);
      
      await storage.updatePlaybook(playbookId, { companyProfile });

      // Step 2: Product Analysis
      console.log(`Analyzing product: ${productName}`);
      const productProfile = await openaiService.runProductAnalysis(productName);
      await storage.updatePlaybook(playbookId, { productProfile });

      // Step 3: Audience Tailoring
      console.log(`Tailoring for audience: ${audience}`);
      const audienceContext = await openaiService.runAudienceMapper(companyProfile, productProfile, audience);

      // Step 4: Playbook Generation
      console.log(`Generating customer success playbook for ${companyName} with SEC insights:`, !!secInsights);
      const playbookContent = await openaiService.runPlaybookGenerator(
        companyProfile, 
        productProfile, 
        audience,
        audienceContext,
        secInsights
      );

      // Step 5: Evidence Collection
      console.log(`Gathering supporting evidence`);
      const evidence = await openaiService.runPlaybookEvidence(
        companyProfile,
        productProfile,
        playbookContent
      );

      // Update playbook with all generated content
      await storage.updatePlaybook(playbookId, {
        summary: playbookContent.summary,
        actionItems: playbookContent.actionItems,
        trainingPlan: playbookContent.trainingPlan,
        successMetrics: playbookContent.successMetrics,
        phases: playbookContent.phases,
        evidence,
        status: 'completed'
      });

      // Create default chat session
      const chatSession = await storage.createChatSession({ playbookId });
      console.log(`Created chat session ${chatSession.id} for playbook ${playbookId}`);

      console.log(`Playbook generation completed for ${companyName} × ${productName} × ${audience}`);
    } catch (error) {
      console.error(`Playbook generation failed for ${companyName}:`, error);
      await storage.updatePlaybook(playbookId, { 
        status: 'failed',
        summary: error instanceof Error ? error.message : 'Unknown error occurred'
      });
    }
  }
}

export const playbookEngine = new PlaybookEngine();