interface TopOpportunity {
  title: string;
  explanation: string;
  scores: {
    impact: number;
    effort: number;
    readiness: number;
    fit: number;
  };
}

interface TopOpportunitiesProps {
  opportunities: TopOpportunity[];
}

export function TopOpportunities({ opportunities }: TopOpportunitiesProps) {
  const getBadgeColor = (index: number) => {
    const colors = [
      'bg-green-500 text-white',
      'bg-green-500 text-white',
      'bg-green-500 text-white'
    ];
    return colors[index] || 'bg-gray-500 text-white';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Top 3 Strategic Opportunities</h3>
      <div className="space-y-4">
        {opportunities.slice(0, 3).map((opportunity, index) => (
          <div key={index} className="border border-slate-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-medium text-slate-900">
                {index + 1}. {opportunity.title}
              </h4>
              <span className={`text-xs px-2 py-1 rounded ${getBadgeColor(index)}`}>
                Strong Bet
              </span>
            </div>
            <p className="text-slate-700 text-sm mb-3">
              {opportunity.explanation}
            </p>
            <div className="flex gap-4 text-xs text-slate-500">
              <span><strong>Impact:</strong> {opportunity.scores.impact.toFixed(1)}/5</span>
              <span><strong>Effort:</strong> {opportunity.scores.effort.toFixed(1)}/5</span>
              <span><strong>Readiness:</strong> {opportunity.scores.readiness.toFixed(1)}/5</span>
              <span><strong>Fit:</strong> {opportunity.scores.fit.toFixed(1)}/5</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
