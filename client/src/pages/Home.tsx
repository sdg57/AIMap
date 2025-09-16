import { Link } from "wouter";

export default function Home() {
  return (
    <div className="bg-slate-50 min-h-screen font-inter text-slate-800">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-brain text-white text-sm"></i>
              </div>
              <h1 className="text-xl font-semibold text-slate-900">Business Intelligence Hub</h1>
            </div>
            <div className="text-sm text-slate-500">Strategic Analysis Services</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-brain text-primary text-3xl"></i>
          </div>
          
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            AI-Powered Business Intelligence
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Transform your business strategy with intelligent analysis and actionable insights. 
            Choose from our specialized assessment services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* AI Opportunity Intelligence */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-chart-line text-white text-xl"></i>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">AI Opportunity Intelligence</h3>
                <p className="text-slate-500">Retail & Consumer Goods</p>
              </div>
            </div>
            
            <p className="text-slate-600 mb-6">
              Discover AI implementation opportunities with automated company analysis. 
              Get color-coded heat maps showing impact, effort, readiness, and strategic fit 
              across Customer Experience, Employee Empowerment, and Operational Agility.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center">
                  <i className="fas fa-check text-green-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Automated web research & analysis</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center">
                  <i className="fas fa-check text-green-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Visual heat map with scoring</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center">
                  <i className="fas fa-check text-green-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Evidence-backed recommendations</span>
              </div>
            </div>
            
            <Link 
              href="/ai-opportunities" 
              data-testid="button-ai-opportunities"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors w-full justify-center"
            >
              <i className="fas fa-chart-line text-sm"></i>
              Start AI Analysis
            </Link>
          </div>

          {/* Cloud Adoption Strategy */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-cloud text-white text-xl"></i>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Cloud Adoption Strategy</h3>
                <p className="text-slate-500">Enterprise Solutions</p>
              </div>
            </div>
            
            <p className="text-slate-600 mb-6">
              Strategic cloud migration planning and implementation guidance for enterprise 
              organizations. Assess readiness, plan migrations, optimize costs, and ensure 
              security compliance throughout your cloud journey.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center">
                  <i className="fas fa-check text-blue-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Cloud readiness assessment</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center">
                  <i className="fas fa-check text-blue-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Migration strategy planning</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center">
                  <i className="fas fa-check text-blue-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Cost & security optimization</span>
              </div>
            </div>
            
            <Link 
              href="/cloud-strategy" 
              data-testid="button-cloud-strategy"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full justify-center"
            >
              <i className="fas fa-cloud text-sm"></i>
              Explore Cloud Strategy
            </Link>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg border border-slate-200 p-6 max-w-3xl mx-auto">
            <h4 className="text-lg font-semibold text-slate-900 mb-3">
              Powered by Advanced AI Analysis
            </h4>
            <p className="text-slate-600">
              Our platform combines sophisticated web research, natural language processing, 
              and business intelligence to deliver actionable insights for your organization's 
              digital transformation journey.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}