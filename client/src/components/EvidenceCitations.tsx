import { useState } from "react";
import type { EvidenceSource } from "@/types/analysis";

interface EvidenceCitationsProps {
  evidence: EvidenceSource[];
}

export function EvidenceCitations({ evidence }: EvidenceCitationsProps) {
  const [showAll, setShowAll] = useState(false);
  const displayedEvidence = showAll ? evidence : evidence.slice(0, 3);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Supporting Evidence</h3>
      <div className="space-y-3">
        {displayedEvidence.map((source, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
            <div className="text-primary font-semibold text-sm">{index + 1}.</div>
            <div className="flex-1">
              <div className="font-medium text-slate-900 text-sm">{source.title}</div>
              <div className="text-slate-600 text-xs mb-1">
                <a 
                  href={source.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {source.url}
                </a> — {source.date}
              </div>
              <div className="text-slate-700 text-sm">{source.relevance}</div>
            </div>
          </div>
        ))}
        
        {evidence.length > 3 && (
          <button 
            onClick={() => setShowAll(!showAll)}
            className="text-primary text-sm font-medium hover:text-blue-700 transition-colors"
          >
            {showAll ? 'Show less' : `View all ${evidence.length} sources`} 
            <i className={`fas ${showAll ? 'fa-arrow-up' : 'fa-arrow-right'} ml-1`}></i>
          </button>
        )}
      </div>
    </div>
  );
}
