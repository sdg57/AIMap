import { Link, useParams } from "wouter";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ChatInterface from "@/components/ChatInterface";
import type { Playbook, ActionItem, TrainingPlan, SuccessMetric, Phase } from "@shared/schema";
import { isPhaseArray, isActionItemArray, isTrainingPlan, isSuccessMetricArray } from "@shared/schema";

export default function PlaybookDetail() {
  const { id } = useParams();
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const { data: playbook, isLoading } = useQuery<Playbook>({
    queryKey: ['/api/playbooks', id],
    enabled: !!id,
    refetchInterval: (query) => {
      // Poll every 2 seconds if playbook is still processing
      const data = query.state.data;
      return data?.status === 'processing' || data?.status === 'pending' ? 2000 : false;
    },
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
          <div className="space-y-8">
            {/* Strategy Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Strategy Overview</h2>
              {playbook.summary ? (
                <p className="text-slate-700 leading-relaxed text-lg" data-testid="text-summary">
                  {playbook.summary}
                </p>
              ) : (
                <p className="text-slate-500 italic">Summary will appear here once processing is complete.</p>
              )}
            </div>

            {/* Implementation Phases */}
            {isPhaseArray(playbook.phases) && playbook.phases.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <h2 className="text-2xl font-semibold text-slate-900 mb-6">Implementation Phases</h2>
                <div className="space-y-6">
                  {playbook.phases.map((phase, index) => (
                    <div key={index} className="border border-slate-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-slate-900" data-testid={`text-phase-${index}-name`}>
                          {phase.name}
                        </h3>
                        <Badge variant="outline" className="text-slate-600">
                          {phase.weeks} {phase.weeks === 1 ? 'week' : 'weeks'}
                        </Badge>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            <i className="fas fa-bullseye text-blue-600"></i>
                            Goals
                          </h4>
                          <ul className="space-y-2">
                            {phase.goals.map((goal, goalIndex) => (
                              <li key={goalIndex} className="flex items-start gap-2 text-slate-700">
                                <i className="fas fa-check-circle text-green-500 mt-1 text-sm"></i>
                                {goal}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            <i className="fas fa-clipboard-list text-purple-600"></i>
                            Key Tasks
                          </h4>
                          <ul className="space-y-2">
                            {phase.tasks.map((task, taskIndex) => (
                              <li key={taskIndex} className="flex items-start gap-2 text-slate-700">
                                <i className="fas fa-circle text-slate-400 mt-1.5 text-xs"></i>
                                {task}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Items */}
            {isActionItemArray(playbook.actionItems) && playbook.actionItems.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <h2 className="text-2xl font-semibold text-slate-900 mb-6">Action Items</h2>
                <div className="space-y-4">
                  {playbook.actionItems.map((item, index) => (
                    <div key={item.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 mb-2" data-testid={`text-action-${index}-title`}>
                            {item.title}
                          </h3>
                          <p className="text-slate-700 mb-4">{item.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <i className="fas fa-user text-blue-600"></i>
                          <span className="text-slate-600">Owner:</span>
                          <Badge variant="secondary">{item.ownerRole}</Badge>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <i className="fas fa-clock text-green-600"></i>
                          <span className="text-slate-600">Timeline:</span>
                          <Badge variant="outline">
                            {item.timelineWeeks} {item.timelineWeeks === 1 ? 'week' : 'weeks'}
                          </Badge>
                        </div>
                        
                        {item.dependencies && item.dependencies.length > 0 && (
                          <div className="flex items-center gap-2">
                            <i className="fas fa-link text-orange-600"></i>
                            <span className="text-slate-600">Dependencies:</span>
                            <span className="text-slate-500">{item.dependencies.length} item(s)</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Training Plan */}
            {isTrainingPlan(playbook.trainingPlan) && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <h2 className="text-2xl font-semibold text-slate-900 mb-6">Training Plan</h2>
                {(() => {
                  const trainingData = playbook.trainingPlan;
                  return (
                    <div className="space-y-6">
                      {trainingData.roles && trainingData.roles.length > 0 && (
                        <div>
                          <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            <i className="fas fa-users text-blue-600"></i>
                            Target Roles
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {trainingData.roles.map((role, index) => (
                              <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                                {role}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {trainingData.modules && trainingData.modules.length > 0 && (
                        <div>
                          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <i className="fas fa-graduation-cap text-green-600"></i>
                            Training Modules
                          </h3>
                          <div className="space-y-4">
                            {trainingData.modules.map((module, index) => (
                              <div key={index} className="border border-slate-200 rounded-lg p-6">
                                <div className="flex items-start justify-between mb-4">
                                  <h4 className="text-lg font-semibold text-slate-900">
                                    {module.title}
                                  </h4>
                                  <div className="flex items-center gap-3">
                                    <Badge variant="outline" className="text-slate-600">
                                      {module.format}
                                    </Badge>
                                    <Badge variant="secondary">
                                      {module.duration}
                                    </Badge>
                                  </div>
                                </div>
                                
                                <div className="grid md:grid-cols-2 gap-6">
                                  <div>
                                    <h5 className="font-medium text-slate-800 mb-2">Learning Objectives:</h5>
                                    <ul className="space-y-1">
                                      {module.objectives.map((objective, objIndex) => (
                                        <li key={objIndex} className="flex items-start gap-2 text-slate-700 text-sm">
                                          <i className="fas fa-arrow-right text-green-500 mt-1 text-xs"></i>
                                          {objective}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  
                                  <div>
                                    <h5 className="font-medium text-slate-800 mb-2">Resources:</h5>
                                    <ul className="space-y-1">
                                      {module.resources.map((resource, resIndex) => (
                                        <li key={resIndex} className="flex items-start gap-2 text-slate-700 text-sm">
                                          <i className="fas fa-file-alt text-blue-500 mt-1 text-xs"></i>
                                          {resource}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Success Metrics */}
            {isSuccessMetricArray(playbook.successMetrics) && playbook.successMetrics.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <h2 className="text-2xl font-semibold text-slate-900 mb-6">Success Metrics</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {playbook.successMetrics.map((metric, index) => (
                    <div key={index} className="border border-slate-200 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold text-slate-900" data-testid={`text-metric-${index}-name`}>
                          {metric.name}
                        </h3>
                        <Badge 
                          variant={metric.type === 'business' ? 'default' : metric.type === 'adoption' ? 'secondary' : 'outline'}
                          className={
                            metric.type === 'business' ? 'bg-green-100 text-green-800' :
                            metric.type === 'adoption' ? 'bg-blue-100 text-blue-800' :
                            'bg-purple-100 text-purple-800'
                          }
                        >
                          {metric.type}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex items-start gap-2">
                          <i className="fas fa-target text-green-600 mt-1"></i>
                          <div>
                            <span className="font-medium text-slate-700">Target:</span>
                            <p className="text-slate-600 mt-1">{metric.target}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-2">
                          <i className="fas fa-chart-bar text-blue-600 mt-1"></i>
                          <div>
                            <span className="font-medium text-slate-700">Measurement:</span>
                            <p className="text-slate-600 mt-1">{metric.measurement}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Assistant */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl shadow-sm border border-orange-200 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 mb-2">AI Strategy Assistant</h2>
                  <p className="text-slate-600">Have questions about your playbook? Chat with our AI assistant to refine your strategy, get implementation tips, or explore alternative approaches.</p>
                </div>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-robot text-orange-600 text-2xl"></i>
                </div>
              </div>
              
              <Button 
                onClick={() => setIsChatOpen(true)}
                className="bg-orange-600 hover:bg-orange-700 text-white" 
                data-testid="button-start-chat"
              >
                <i className="fas fa-comments mr-2"></i>
                Start Conversation
              </Button>
            </div>

            {/* Footer */}
            <div className="text-center pt-8 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                Created {playbook.createdAt ? new Date(playbook.createdAt).toLocaleDateString() : 'Unknown'} • 
                Last updated {playbook.updatedAt ? new Date(playbook.updatedAt).toLocaleDateString() : 'Unknown'}
              </p>
            </div>
          </div>
        )}
        
        {/* Chat Interface */}
        {playbook && isChatOpen && (
          <ChatInterface
            playbookId={playbook.id}
            companyName={playbook.companyName}
            productName={playbook.productName}
            audience={playbook.audience}
            onClose={() => setIsChatOpen(false)}
            defaultExpanded={true}
          />
        )}
      </main>
    </div>
  );
}