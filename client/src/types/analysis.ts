export interface Analysis {
  id: string;
  companyName: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  collectorData?: CollectorResult[];
  companyProfile?: CompanyProfile;
  opportunities?: Opportunity[];
  scores?: OpportunityScore[];
  evidence?: EvidenceSource[];
  summary?: SynthesisResult;
  createdAt: Date;
  updatedAt: Date;
}

export interface CollectorResult {
  title: string;
  url: string;
  date: string;
  quoteA: string;
  quoteB: string;
}

export interface CompanyProfile {
  description: string;
  keywords: string[];
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  category: 'CX' | 'EE' | 'OA';
  impact: number;
  effort: number;
  readiness: number;
  fit: number;
  rationale: string;
  explanation: string;
}

export interface OpportunityScore {
  opportunityId: string;
  title: string;
  category: string;
  impact: number;
  effort: number;
  readiness: number;
  fit: number;
  rationale: string;
}

export interface EvidenceSource {
  title: string;
  url: string;
  date: string;
  relevance: string;
}

export interface SynthesisResult {
  companySummary: string;
  topOpportunities: Array<{
    title: string;
    explanation: string;
    scores: {
      impact: number;
      effort: number;
      readiness: number;
      fit: number;
    };
  }>;
  pilotRecommendation: {
    team: string[];
    data: string[];
    metrics: string[];
  };
}
