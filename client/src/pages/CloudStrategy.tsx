import { Link, useLocation } from "wouter";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertPlaybookSchema, audienceSchema, type InsertPlaybook, type Playbook } from "@shared/schema";

const audienceOptions = [
  { value: "Finance", label: "Finance" },
  { value: "HR", label: "Human Resources" },
  { value: "Operations", label: "Operations" },
  { value: "IT", label: "Information Technology" },
  { value: "Supply Chain", label: "Supply Chain" },
  { value: "Customer Experience", label: "Customer Experience" },
  { value: "Product Management", label: "Product Management" }
];

export default function CloudStrategy() {
  const [, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState<'form' | 'processing' | 'completed'>('form');
  const { toast } = useToast();

  const form = useForm<InsertPlaybook>({
    resolver: zodResolver(insertPlaybookSchema),
    defaultValues: {
      companyName: "",
      productName: "",
      audience: "Finance"
    }
  });

  const createPlaybookMutation = useMutation({
    mutationFn: async (data: InsertPlaybook) => {
      const response = await apiRequest('POST', '/api/playbooks', data);
      return await response.json();
    },
    onSuccess: (playbook: Playbook) => {
      setCurrentStep('processing');
      queryClient.invalidateQueries({ queryKey: ['/api/playbooks'] });
      toast({
        title: "Success!",
        description: "Your customer success playbook is being generated. This may take a few minutes."
      });
      // Redirect to the playbook detail page after a short delay
      setTimeout(() => {
        navigate(`/playbook/${playbook.id}`);
      }, 2000);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create playbook. Please try again.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: InsertPlaybook) => {
    createPlaybookMutation.mutate(data);
  };

  if (currentStep === 'processing') {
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
            
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Generating Your Playbook
            </h2>
            
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Our AI is analyzing your company and creating a personalized customer success strategy. 
              This process typically takes 2-3 minutes.
            </p>
            
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-2xl mx-auto">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <i className="fas fa-search text-white text-xs"></i>
                  </div>
                  <span className="text-slate-700">Researching company background...</span>
                </div>
                <div className="flex items-center gap-3 opacity-60">
                  <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center">
                    <i className="fas fa-cog text-slate-500 text-xs"></i>
                  </div>
                  <span className="text-slate-500">Analyzing product capabilities...</span>
                </div>
                <div className="flex items-center gap-3 opacity-30">
                  <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center">
                    <i className="fas fa-users text-slate-400 text-xs"></i>
                  </div>
                  <span className="text-slate-400">Tailoring for target audience...</span>
                </div>
                <div className="flex items-center gap-3 opacity-30">
                  <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center">
                    <i className="fas fa-chart-line text-slate-400 text-xs"></i>
                  </div>
                  <span className="text-slate-400">Creating success strategy...</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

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
            <div className="text-sm text-slate-500">AI-Powered Customer Success</div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-cloud text-blue-600 text-2xl"></i>
          </div>
          
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Create Customer Success Playbook
          </h2>
          
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Generate personalized SaaS adoption strategies by analyzing your target company, 
            product capabilities, and specific audience needs.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-2xl mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Company Name</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="e.g. Acme Corporation"
                        data-testid="input-company-name"
                        className="h-11"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="productName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SaaS Product Name</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="e.g. Salesforce CRM"
                        data-testid="input-product-name"
                        className="h-11"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="audience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Department/Audience</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-audience" className="h-11">
                          <SelectValue placeholder="Select target audience" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {audienceOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-4 pt-4">
                <Link 
                  href="/" 
                  data-testid="button-cancel"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <i className="fas fa-arrow-left text-sm"></i>
                  Back to Services
                </Link>
                
                <Button 
                  type="submit" 
                  disabled={createPlaybookMutation.isPending}
                  data-testid="button-create-playbook"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-11"
                >
                  {createPlaybookMutation.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-magic mr-2 text-sm"></i>
                      Generate Playbook
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </div>
        
        {/* Features Preview */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">
            Your Playbook Will Include
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-tasks text-green-600 text-xl"></i>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Action Items</h4>
              <p className="text-sm text-slate-600">Prioritized implementation steps</p>
            </div>
            
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-graduation-cap text-blue-600 text-xl"></i>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Training Plan</h4>
              <p className="text-sm text-slate-600">Customized learning path</p>
            </div>
            
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-chart-line text-purple-600 text-xl"></i>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Success Metrics</h4>
              <p className="text-sm text-slate-600">KPIs and measurement framework</p>
            </div>
            
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-comments text-orange-600 text-xl"></i>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">AI Assistant</h4>
              <p className="text-sm text-slate-600">Interactive strategy refinement</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}