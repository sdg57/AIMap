import type { Opportunity, EvidenceSource } from "@/types/analysis";

interface HeatMapVisualizationProps {
  opportunities: Opportunity[];
  evidence?: EvidenceSource[];
}

export function HeatMapVisualization({ opportunities, evidence = [] }: HeatMapVisualizationProps) {
  const getOpportunitiesByCategory = (category: 'CX' | 'EE' | 'OA') => {
    return opportunities.filter(opp => opp.category === category);
  };

  const getColorClass = (opportunity: Opportunity) => {
    const overallScore = (opportunity.impact + (6 - opportunity.effort) + opportunity.readiness + opportunity.fit) / 4;
    
    if (overallScore >= 4.0) {
      return {
        bg: 'bg-green-50',
        border: 'border-green-200',
        hover: 'hover:border-green-400',
        text: 'text-green-700'
      };
    } else if (overallScore >= 3.0) {
      return {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        hover: 'hover:border-yellow-400',
        text: 'text-yellow-700'
      };
    } else {
      return {
        bg: 'bg-red-50',
        border: 'border-red-200',
        hover: 'hover:border-red-400',
        text: 'text-red-700'
      };
    }
  };

  const OpportunityCard = ({ opportunity }: { opportunity: Opportunity }) => {
    const colors = getColorClass(opportunity);
    const overallScore = (opportunity.impact + (6 - opportunity.effort) + opportunity.readiness + opportunity.fit) / 4;
    
    return (
      <div className={`relative group cursor-pointer p-3 rounded-lg border ${colors.bg} ${colors.border} ${colors.hover} transition-all duration-200 hover:shadow-md`}>
        <div className="text-xs font-medium text-slate-900 mb-2 line-clamp-2">
          {opportunity.title}
        </div>
        
        {/* Single Overall Score */}
        <div className="text-center mb-2">
          <div className={`text-lg font-bold ${colors.text}`}>
            {overallScore.toFixed(1)}
          </div>
          <div className="text-xs text-slate-500">Score</div>
        </div>
        
        {/* Compact metrics row */}
        <div className="flex justify-between text-xs text-slate-600">
          <span>I:{opportunity.impact}</span>
          <span>E:{opportunity.effort}</span>
          <span>R:{opportunity.readiness}</span>
          <span>F:{opportunity.fit}</span>
        </div>
        
        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-20">
          <div className="bg-slate-900 text-white text-xs rounded-lg p-3 max-w-sm shadow-lg">
            <div className="font-medium mb-1">{opportunity.title}</div>
            <div className="text-slate-300 mb-2">{opportunity.explanation}</div>
            <div className="grid grid-cols-2 gap-1 text-xs border-t border-slate-700 pt-2 mb-2">
              <div>Impact: {opportunity.impact}/5</div>
              <div>Effort: {opportunity.effort}/5</div>
              <div>Readiness: {opportunity.readiness}/5</div>
              <div>Fit: {opportunity.fit}/5</div>
            </div>
            {evidence.length > 0 && (
              <div className="border-t border-slate-700 pt-2">
                <div className="font-medium mb-1 text-slate-200">Supporting Evidence:</div>
                <div className="space-y-1 max-h-24 overflow-y-auto">
                  {evidence.slice(0, 3).map((item, index) => (
                    <div key={index} className="text-slate-400">
                      <div className="font-medium text-slate-300">{item.title}</div>
                      <div className="text-xs">{item.relevance}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-900">AI Opportunity Heat Map</h3>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-slate-600">Strong Bet</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span className="text-slate-600">Consider</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-slate-600">Save for Later</span>
            </div>
          </div>
          <div className="text-xs text-slate-500 border-l border-slate-300 pl-4">
            <span className="font-medium">Metrics:</span> I=Impact, E=Effort, R=Readiness, F=Fit
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Customer Experience Category */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
              <i className="fas fa-users text-blue-600 text-xs"></i>
            </div>
            Customer Experience
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {getOpportunitiesByCategory('CX').map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        </div>

        {/* Employee Empowerment Category */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
            <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
              <i className="fas fa-user-tie text-purple-600 text-xs"></i>
            </div>
            Employee Empowerment
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
            {getOpportunitiesByCategory('EE').map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        </div>

        {/* Operational Agility Category */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
              <i className="fas fa-cogs text-orange-600 text-xs"></i>
            </div>
            Operational Agility
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {getOpportunitiesByCategory('OA').map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
