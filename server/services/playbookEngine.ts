import { openaiService } from './openai.js';
import { webScraperService } from './webScraper.js';
import { storage } from '../storage.js';
import type { Playbook, Audience } from '@shared/schema';

export class PlaybookEngine {
  async runFullPlaybook(playbookId: string, companyName: string, productName: string, audience: Audience): Promise<void> {
    try {
      // Update status to processing
      await storage.updatePlaybook(playbookId, { status: 'processing' });

      // Step 1: Company Research (reuse existing collector/summarizer)
      console.log(`Starting company research for ${companyName}`);
      const scrapedPages = await webScraperService.searchCompanyPages(companyName);
      const webData = scrapedPages.map(page => 
        `${page.title} — ${page.url} — ${page.publishDate || 'N/A'} — ${page.content.substring(0, 500)}`
      ).join('\n\n');

      const collectorData = await openaiService.runCollector(companyName, webData);
      const companyProfile = await openaiService.runSummarizer(companyName, collectorData);
      
      await storage.updatePlaybook(playbookId, { companyProfile });

      // Step 2: Product Analysis
      console.log(`Analyzing product: ${productName}`);
      const productProfile = await openaiService.runProductAnalysis(productName);
      await storage.updatePlaybook(playbookId, { productProfile });

      // Step 3: Audience Tailoring
      console.log(`Tailoring for audience: ${audience}`);
      const audienceContext = await openaiService.runAudienceMapper(companyProfile, productProfile, audience);

      // Step 4: Playbook Generation
      console.log(`Generating customer success playbook for ${companyName}`);
      const playbookContent = await openaiService.runPlaybookGenerator(
        companyProfile, 
        productProfile, 
        audience,
        audienceContext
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