import axios from 'axios';
import * as cheerio from 'cheerio';

export interface SECFiling {
  accessionNumber: string;
  filingDate: string;
  form: string;
  fileNumber: string;
  formName: string;
  size: number;
  isXBRL: boolean;
  isInlineXBRL: boolean;
}

export interface CompanyFinancials {
  cik: string;
  entityName: string;
  tickers: string[];
  exchanges: string[];
  sic: string;
  sicDescription: string;
  insiderTransactionForOwnerExists: boolean;
  insiderTransactionForIssuerExists: boolean;
  name: string;
  facts: any;
}

export interface FilingContent {
  url: string;
  businessDescription: string;
  riskFactors: string;
  strategy: string;
  technologyInvestments: string;
  boardPriorities: string;
  competitiveStrengths: string;
  managementDiscussion: string;
}

export class SECFilingsService {
  private readonly baseUrl = 'https://data.sec.gov';
  private readonly userAgent = 'AI Business Intelligence Platform admin@company.com';
  private readonly rateLimitDelay = 120; // 120ms = ~8 requests per second (under 10/sec limit)
  private companyTickersCache: Record<string, { cik_str: string, ticker: string, title: string }> | null = null;

  private async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private async makeSecRequest(url: string): Promise<any> {
    await this.delay(this.rateLimitDelay);
    
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': this.userAgent,
          'Accept': 'application/json',
          'Accept-Encoding': 'gzip, deflate'
        },
        timeout: 15000,
      });
      return response.data;
    } catch (error) {
      console.error(`SEC API request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Load company tickers from SEC's official API
   */
  async loadCompanyTickers(): Promise<void> {
    if (this.companyTickersCache) {
      return; // Already loaded
    }

    try {
      const response = await this.makeSecRequest('https://www.sec.gov/files/company_tickers.json');
      this.companyTickersCache = response;
      console.log(`Loaded ${Object.keys(response).length} company tickers from SEC API`);
    } catch (error) {
      console.error('Failed to load company tickers from SEC:', error);
      this.companyTickersCache = {}; // Set empty cache to avoid retrying
    }
  }

  /**
   * Look up company CIK number by company name using SEC's official API
   */
  async lookupCompanyCIK(companyName: string): Promise<string | null> {
    try {
      // Load company tickers if not already cached
      await this.loadCompanyTickers();
      
      if (!this.companyTickersCache) {
        console.log('No company tickers cache available, using fallback method');
        return this.fallbackCIKLookup(companyName);
      }

      const normalizedName = companyName.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
      
      // Search through all companies in the SEC database
      for (const [key, company] of Object.entries(this.companyTickersCache)) {
        const companyTitle = company.title.toLowerCase();
        const ticker = company.ticker.toLowerCase();
        
        // Exact match on company name or ticker
        if (companyTitle === normalizedName || ticker === normalizedName) {
          return String(company.cik_str).padStart(10, '0');
        }
        
        // Partial matches for common variations
        if (companyTitle.includes(normalizedName) || normalizedName.includes(companyTitle)) {
          return String(company.cik_str).padStart(10, '0');
        }
        
        // Check if input matches ticker
        if (normalizedName === ticker) {
          return String(company.cik_str).padStart(10, '0');
        }
      }

      console.log(`CIK not found in SEC database for company: ${companyName}`);
      // Fall back to hardcoded mappings for common companies
      return this.fallbackCIKLookup(companyName);
    } catch (error) {
      console.error('Error looking up company CIK:', error);
      return this.fallbackCIKLookup(companyName);
    }
  }

  /**
   * Fallback CIK lookup for common companies when SEC API fails
   */
  private fallbackCIKLookup(companyName: string): string | null {
    const normalizedName = companyName.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    const cikMappings: Record<string, string> = {
      'tesla': '0001318605',
      'apple': '0000320193',
      'microsoft': '0000789019',
      'amazon': '0001018724',
      'google': '0001652044',
      'alphabet': '0001652044',
      'facebook': '0001326801',
      'meta': '0001326801',
      'netflix': '0001065280',
      'nvidia': '0001045810',
      'walmart': '0000104169',
      'target': '0000027419',
      'gap': '0000039911',
      'starbucks': '0000829224',
      'nike': '0000320187',
      'cocacola': '0000021344',
      'pepsi': '0000077476',
      'mcdonalds': '0000063908',
      'boeing': '0000012927',
      'ge': '0000040545',
      'ibm': '0000051143',
      'intel': '0000050863',
      'cisco': '0000858877',
      'oracle': '0001341439'
    };

    // Try exact match first
    if (cikMappings[normalizedName]) {
      return cikMappings[normalizedName];
    }

    // Try partial matches
    for (const [key, cik] of Object.entries(cikMappings)) {
      if (normalizedName.includes(key) || key.includes(normalizedName)) {
        return cik;
      }
    }

    return null;
  }

  /**
   * Get company submissions data from SEC
   */
  async getCompanySubmissions(cik: string): Promise<any> {
    const url = `${this.baseUrl}/submissions/CIK${cik.padStart(10, '0')}.json`;
    return await this.makeSecRequest(url);
  }

  /**
   * Get filing index to find the primary document
   */
  async getFilingIndex(cik: string, accessionNumber: string): Promise<any> {
    const accessionNoNoDashes = accessionNumber.replace(/-/g, '');
    const url = `${this.baseUrl}/Archives/edgar/data/${cik}/${accessionNoNoDashes}/index.json`;
    return await this.makeSecRequest(url);
  }

  /**
   * Get the most recent 10-K filing for a company
   */
  async getLatest10KFiling(companyName: string): Promise<SECFiling | null> {
    try {
      const cik = await this.lookupCompanyCIK(companyName);
      if (!cik) {
        console.log(`No CIK found for ${companyName}`);
        return null;
      }

      const submissions = await this.getCompanySubmissions(cik);
      
      // Validate submissions data structure
      if (!submissions || !submissions.filings || !submissions.filings.recent) {
        console.log(`Invalid submissions data structure for ${companyName}`);
        return null;
      }
      
      const recentFilings = submissions.filings.recent;
      
      // Validate recent filings arrays
      if (!recentFilings.form || !Array.isArray(recentFilings.form) || recentFilings.form.length === 0) {
        console.log(`No recent filings found for ${companyName}`);
        return null;
      }

      // Find the most recent 10-K filing
      for (let i = 0; i < recentFilings.form.length; i++) {
        if (recentFilings.form[i] === '10-K') {
          return {
            accessionNumber: recentFilings.accessionNumber?.[i] || '',
            filingDate: recentFilings.filingDate?.[i] || '',
            form: recentFilings.form[i],
            fileNumber: recentFilings.fileNumber?.[i] || '',
            formName: recentFilings.formName?.[i] || '',
            size: recentFilings.size?.[i] || 0,
            isXBRL: recentFilings.isXBRL?.[i] === 1,
            isInlineXBRL: recentFilings.isInlineXBRL?.[i] === 1,
          };
        }
      }

      console.log(`No 10-K filing found for ${companyName}`);
      return null;
    } catch (error) {
      console.error(`Error getting 10-K filing for ${companyName}:`, error);
      return null;
    }
  }

  /**
   * Fetch and parse 10-K filing content
   */
  async parse10KContent(companyName: string, cik: string, filing: SECFiling): Promise<FilingContent | null> {
    try {
      // Use filing index to get the exact primary document
      console.log(`Getting filing index for ${companyName}`);
      
      let primaryDocumentName = '';
      try {
        const filingIndex = await this.getFilingIndex(cik, filing.accessionNumber);
        
        // Find the primary document (usually the 10-K form itself)
        const primaryDoc = filingIndex.directory.item.find((item: any) => 
          item.name.includes('10-k') || item.name.includes('10k') || 
          (item.type === 'html' || item.type === 'htm') && item.name.includes(filing.accessionNumber)
        );
        
        if (primaryDoc) {
          primaryDocumentName = primaryDoc.name;
          console.log(`Found primary document: ${primaryDocumentName}`);
        } else {
          // Fallback to first HTML document
          const htmlDoc = filingIndex.directory.item.find((item: any) => 
            item.type === 'html' || item.type === 'htm'
          );
          if (htmlDoc) {
            primaryDocumentName = htmlDoc.name;
            console.log(`Using fallback HTML document: ${primaryDocumentName}`);
          }
        }
      } catch (indexError) {
        console.log(`Failed to get filing index, using fallback approach:`, indexError instanceof Error ? indexError.message : 'Unknown error');
      }

      // Build the filing URL
      const accessionNoNoDashes = filing.accessionNumber.replace(/-/g, '');
      const baseFilingUrl = `https://www.sec.gov/Archives/edgar/data/${cik}/${accessionNoNoDashes}`;
      
      // Try to get the primary document or use fallback URLs
      const possibleUrls = [];
      
      // Add primary document URL if found
      if (primaryDocumentName) {
        possibleUrls.push(`${baseFilingUrl}/${primaryDocumentName}`);
      }
      
      // Add fallback URLs
      possibleUrls.push(
        `${baseFilingUrl}/${filing.accessionNumber}.htm`,
        `${baseFilingUrl}/${filing.accessionNumber}-index.htm`,
        `${baseFilingUrl}/${filing.accessionNumber}.txt`
      );

      let htmlContent = '';
      let workingUrl = '';

      for (const url of possibleUrls) {
        try {
          console.log(`Trying to fetch: ${url}`);
          await this.delay(this.rateLimitDelay);
          const response = await axios.get(url, {
            headers: { 'User-Agent': this.userAgent },
            timeout: 30000,
          });
          htmlContent = response.data;
          workingUrl = url;
          console.log(`Successfully fetched content from: ${url}`);
          break;
        } catch (error) {
          console.log(`Failed to fetch ${url}, trying next...`);
          continue;
        }
      }

      if (!htmlContent) {
        console.error(`Could not fetch 10-K content for ${companyName}`);
        return null;
      }

      // Parse the HTML content
      return this.extractBusinessIntelligence(workingUrl, htmlContent);
    } catch (error) {
      console.error(`Error parsing 10-K content for ${companyName}:`, error);
      return null;
    }
  }

  /**
   * Extract business intelligence from 10-K filing
   */
  private extractBusinessIntelligence(url: string, htmlContent: string): FilingContent {
    const $ = cheerio.load(htmlContent);
    
    // Remove scripts and styles
    $('script, style').remove();
    
    const text = $('body').text().replace(/\s+/g, ' ').trim();
    
    // Extract key sections using pattern matching
    const sections = {
      businessDescription: this.extractSection(text, [
        'business',
        'overview',
        'our company',
        'company overview',
        'business description'
      ]),
      riskFactors: this.extractSection(text, [
        'risk factors',
        'principal risks',
        'business risks'
      ]),
      strategy: this.extractSection(text, [
        'strategy',
        'business strategy',
        'strategic',
        'growth strategy',
        'strategic priorities',
        'strategic initiatives'
      ]),
      technologyInvestments: this.extractSection(text, [
        'technology',
        'digital',
        'innovation',
        'research and development',
        'r&d',
        'technology investments',
        'digital transformation',
        'artificial intelligence',
        'machine learning',
        'data analytics',
        'cloud',
        'automation'
      ]),
      boardPriorities: this.extractSection(text, [
        'board',
        'governance',
        'directors',
        'executive',
        'leadership',
        'board priorities',
        'corporate governance',
        'management priorities'
      ]),
      competitiveStrengths: this.extractSection(text, [
        'competitive',
        'advantages',
        'strengths',
        'competitive position',
        'market position'
      ]),
      managementDiscussion: this.extractSection(text, [
        'management discussion',
        'md&a',
        'financial condition',
        'results of operations'
      ])
    };

    return {
      url,
      businessDescription: sections.businessDescription,
      riskFactors: sections.riskFactors,
      strategy: sections.strategy,
      technologyInvestments: sections.technologyInvestments,
      boardPriorities: sections.boardPriorities,
      competitiveStrengths: sections.competitiveStrengths,
      managementDiscussion: sections.managementDiscussion
    };
  }

  /**
   * Extract relevant section content based on keywords
   */
  private extractSection(text: string, keywords: string[]): string {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
    const relevantSentences: string[] = [];
    
    for (const sentence of sentences) {
      const lowerSentence = sentence.toLowerCase();
      const keywordMatches = keywords.filter(keyword => 
        lowerSentence.includes(keyword.toLowerCase())
      );
      
      if (keywordMatches.length > 0) {
        relevantSentences.push(sentence.trim());
      }
    }
    
    // Take the most relevant sentences and limit length
    return relevantSentences
      .slice(0, 10) // Limit to top 10 sentences
      .join('. ')
      .substring(0, 2000) // Limit to 2000 chars
      .trim();
  }

  /**
   * Get comprehensive company analysis from 10-K filing
   */
  async analyzeCompany10K(companyName: string): Promise<FilingContent | null> {
    try {
      console.log(`Analyzing 10-K filing for ${companyName}`);
      
      const cik = await this.lookupCompanyCIK(companyName);
      if (!cik) {
        return null;
      }

      const filing = await this.getLatest10KFiling(companyName);
      if (!filing) {
        return null;
      }

      console.log(`Found 10-K filing dated ${filing.filingDate} for ${companyName}`);
      return await this.parse10KContent(companyName, cik, filing);
    } catch (error) {
      console.error(`Error analyzing 10-K for ${companyName}:`, error);
      return null;
    }
  }
}