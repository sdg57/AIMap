import { Link } from "wouter";

export default function CloudStrategy() {
  return (
    <div className="bg-slate-50 min-h-screen font-inter text-slate-800">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Link href="/" className="flex items-center space-x-3 hover:opacity-80">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <i className="fas fa-cloud text-white text-sm"></i>
                </div>
                <h1 className="text-xl font-semibold text-slate-900">Cloud Adoption Strategy</h1>
              </Link>
            </div>
            <div className="text-sm text-slate-500">Enterprise Solutions</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-cloud text-blue-600 text-2xl"></i>
          </div>
          
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Cloud Adoption Strategy
          </h2>
          
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Strategic cloud migration planning and implementation guidance for enterprise organizations.
          </p>
          
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <i className="fas fa-hammer text-amber-600 text-xl"></i>
              </div>
            </div>
            
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Coming Soon
            </h3>
            
            <p className="text-slate-600 mb-6">
              We're building comprehensive cloud strategy assessment tools to help enterprises 
              plan their digital transformation journey. This service will provide:
            </p>
            
            <div className="text-left space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center mt-0.5">
                  <i className="fas fa-check text-green-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Cloud readiness assessment</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center mt-0.5">
                  <i className="fas fa-check text-green-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Migration strategy recommendations</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center mt-0.5">
                  <i className="fas fa-check text-green-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Cost optimization analysis</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center mt-0.5">
                  <i className="fas fa-check text-green-600 text-xs"></i>
                </div>
                <span className="text-slate-700">Security and compliance guidance</span>
              </div>
            </div>
            
            <Link 
              href="/" 
              data-testid="button-back-home"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              <i className="fas fa-arrow-left text-sm"></i>
              Back to Services
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}