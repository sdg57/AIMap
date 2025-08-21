import type { CompanyProfile as CompanyProfileType } from "@/types/analysis";

interface CompanyProfileProps {
  companyName: string;
  profile: CompanyProfileType;
}

export function CompanyProfile({ companyName, profile }: CompanyProfileProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Company Profile</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-slate-700 leading-relaxed">
            {profile.description}
          </p>
        </div>
        <div>
          <h4 className="font-medium text-slate-900 mb-2">Key Attributes</h4>
          <div className="flex flex-wrap gap-2">
            {profile.keywords.map((keyword, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
