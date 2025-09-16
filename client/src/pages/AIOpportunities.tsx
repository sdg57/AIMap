import { useState } from "react";
import { CompanyInput } from "@/components/CompanyInput";
import { CompanyProfile } from "@/components/CompanyProfile";
import { HeatMapVisualization } from "@/components/HeatMapVisualization";
import { TopOpportunities } from "@/components/TopOpportunities";
import { EvidenceCitations } from "@/components/EvidenceCitations";
import { PilotRecommendation } from "@/components/PilotRecommendation";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import type { Analysis } from "@/types/analysis";
import { Link } from "wouter";

export default function AIOpportunities() {
  const [currentAnalysisId, setCurrentAnalysisId] = useState<string | null>(null);

  const { data: analysis, isLoading } = useQuery<Analysis>({
    queryKey: ["/api/analyses", currentAnalysisId],
    enabled: !!currentAnalysisId,
    refetchInterval: (query) => {
      // Poll every 2 seconds if analysis is still processing
      const data = query.state.data;
      return data?.status === 'processing' || data?.status === 'pending' ? 2000 : false;
    },
  });

  const isAnalysisComplete = analysis?.status === 'completed';

  return (
    <div className="bg-slate-50 min-h-screen font-inter text-slate-800">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Link href="/" className="flex items-center space-x-3 hover:opacity-80">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <i className="fas fa-chart-line text-white text-sm"></i>
                </div>
                <h1 className="text-xl font-semibold text-slate-900">AI Opportunity Intelligence</h1>
              </Link>
            </div>
            <div className="text-sm text-slate-500">Retail & Consumer Goods</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/">
            <Button 
              variant="outline" 
              className="flex items-center gap-2 hover:bg-slate-50"
              data-testid="button-back-home"
            >
              <i className="fas fa-arrow-left text-sm"></i>
              Back to Home
            </Button>
          </Link>
        </div>

        <CompanyInput 
          onAnalysisStart={setCurrentAnalysisId}
          isLoading={isLoading}
        />

        {analysis && (
          <div className="space-y-8 mt-8">
            {/* Loading State */}
            {(analysis.status === 'pending' || analysis.status === 'processing') && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Analyzing {analysis.companyName}...
                    </h3>
                    <p className="text-slate-600">
                      {analysis.status === 'pending' 
                        ? 'Starting analysis pipeline...' 
                        : 'Processing company data and generating insights...'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Error State */}
            {analysis.status === 'failed' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <i className="fas fa-exclamation-triangle text-red-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Analysis Failed</h3>
                    <p className="text-slate-600">
                      Unable to complete analysis for {analysis.companyName}. Please try again.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Completed Analysis */}
            {isAnalysisComplete && (
              <>
                {analysis.companyProfile && (
                  <CompanyProfile 
                    companyName={analysis.companyName}
                    profile={analysis.companyProfile}
                  />
                )}

                {analysis.opportunities && (
                  <HeatMapVisualization 
                    opportunities={analysis.opportunities} 
                    evidence={analysis.evidence}
                  />
                )}

                {analysis.summary?.topOpportunities && (
                  <TopOpportunities opportunities={analysis.summary.topOpportunities} />
                )}

                {analysis.evidence && (
                  <EvidenceCitations evidence={analysis.evidence} />
                )}

                {analysis.summary?.pilotRecommendation && (
                  <PilotRecommendation 
                    recommendation={analysis.summary.pilotRecommendation}
                    topOpportunity={analysis.summary.topOpportunities[0]?.title || ''}
                  />
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}