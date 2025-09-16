import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import type { Playbook } from "@shared/schema";

export default function PlaybookDetail() {
  const { id } = useParams();
  
  const { data: playbook, isLoading } = useQuery<Playbook>({
    queryKey: ['/api/playbooks', id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="bg-slate-50 min-h-screen font-inter text-slate-800">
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
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Loading Playbook...</h2>
            <p className="text-slate-600">Please wait while we load your customer success playbook.</p>
          </div>
        </main>
      </div>
    );
  }

  if (!playbook) {
    return (
      <div className="bg-slate-50 min-h-screen font-inter text-slate-800">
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
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-exclamation-triangle text-red-600 text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Playbook Not Found</h2>
            <p className="text-slate-600 mb-8">The requested customer success playbook could not be found.</p>
            
            <Link href="/cloud-strategy" data-testid="button-create-new">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <i className="fas fa-plus mr-2"></i>
                Create New Playbook
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Completed</span>;
      case 'processing':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Processing...</span>;
      case 'failed':
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">Failed</span>;
      default:
        return <span className="px-3 py-1 bg-slate-100 text-slate-800 rounded-full text-sm font-medium">Pending</span>;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-inter text-slate-800">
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
            <div className="flex items-center gap-4">
              {getStatusBadge(playbook.status)}
              <Link href="/cloud-strategy" data-testid="button-create-another">
                <Button variant="outline" size="sm">
                  <i className="fas fa-plus mr-2 text-xs"></i>
                  Create Another
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <Link href="/" className="hover:text-slate-700">Home</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <Link href="/cloud-strategy" className="hover:text-slate-700">Cloud Strategy</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <span>Playbook</span>
          </div>
          
          <h1 className="text-3xl font-bold text-slate-900 mb-2" data-testid="text-playbook-title">
            {playbook.companyName} × {playbook.productName}
          </h1>
          <p className="text-lg text-slate-600" data-testid="text-playbook-audience">
            Customer Success Strategy for {playbook.audience} Team
          </p>
        </div>

        {playbook.status === 'processing' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-600 mt-1"></div>
              <div>
                <h3 className="font-semibold text-yellow-900 mb-2">Processing Your Playbook</h3>
                <p className="text-yellow-800">
                  Our AI is currently analyzing your company and generating a customized customer success strategy. 
                  This typically takes 2-3 minutes. You can refresh this page to check for updates.
                </p>
              </div>
            </div>
          </div>
        )}

        {playbook.status === 'failed' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <i className="fas fa-exclamation-circle text-red-600 text-xl mt-1"></i>
              <div>
                <h3 className="font-semibold text-red-900 mb-2">Generation Failed</h3>
                <p className="text-red-800 mb-4">
                  We encountered an error while generating your playbook. This could be due to insufficient 
                  company information or technical issues.
                </p>
                <Link href="/cloud-strategy" data-testid="button-try-again">
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    Try Again
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {playbook.status === 'completed' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Strategy Overview</h2>
              {playbook.summary ? (
                <p className="text-slate-700 leading-relaxed" data-testid="text-summary">
                  {playbook.summary}
                </p>
              ) : (
                <p className="text-slate-500 italic">Summary will appear here once processing is complete.</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-tasks text-green-600"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">Action Items</h3>
                </div>
                <p className="text-slate-600">
                  {playbook.actionItems ? "Prioritized implementation steps available" : "Being generated..."}
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-graduation-cap text-blue-600"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">Training Plan</h3>
                </div>
                <p className="text-slate-600">
                  {playbook.trainingPlan ? "Customized learning path ready" : "Being created..."}
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-chart-line text-purple-600"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">Success Metrics</h3>
                </div>
                <p className="text-slate-600">
                  {playbook.successMetrics ? "KPIs and measurement framework defined" : "Being developed..."}
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-comments text-orange-600"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">AI Assistant</h3>
                </div>
                <p className="text-slate-600">Chat with AI to refine your strategy</p>
                <Button className="mt-3 bg-orange-600 hover:bg-orange-700 text-white" size="sm" data-testid="button-chat">
                  <i className="fas fa-comments mr-2"></i>
                  Start Chat
                </Button>
              </div>
            </div>

            <div className="text-center pt-6">
              <p className="text-sm text-slate-500">
                Created {playbook.createdAt ? new Date(playbook.createdAt).toLocaleDateString() : 'Unknown'} • 
                Last updated {playbook.updatedAt ? new Date(playbook.updatedAt).toLocaleDateString() : 'Unknown'}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}