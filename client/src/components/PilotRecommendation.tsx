interface PilotRecommendationProps {
  recommendation: {
    team: string[];
    data: string[];
    metrics: string[];
  };
  topOpportunity: string;
}

export function PilotRecommendation({ recommendation, topOpportunity }: PilotRecommendationProps) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">
        Recommended 8-Week Pilot: {topOpportunity}
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-medium text-slate-900 mb-2 flex items-center gap-2">
            <i className="fas fa-users text-primary"></i>
            Team Structure
          </h4>
          <ul className="text-sm text-slate-700 space-y-1">
            {recommendation.team.map((role, index) => (
              <li key={index}>• {role}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-slate-900 mb-2 flex items-center gap-2">
            <i className="fas fa-database text-primary"></i>
            Data Requirements
          </h4>
          <ul className="text-sm text-slate-700 space-y-1">
            {recommendation.data.map((requirement, index) => (
              <li key={index}>• {requirement}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-slate-900 mb-2 flex items-center gap-2">
            <i className="fas fa-target text-primary"></i>
            Success Metrics
          </h4>
          <ul className="text-sm text-slate-700 space-y-1">
            {recommendation.metrics.map((metric, index) => (
              <li key={index}>• {metric}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
