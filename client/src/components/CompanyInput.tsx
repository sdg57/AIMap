import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CompanyInputProps {
  onAnalysisStart: (analysisId: string) => void;
  isLoading: boolean;
}

export function CompanyInput({ onAnalysisStart, isLoading }: CompanyInputProps) {
  const [companyName, setCompanyName] = useState("");
  const { toast } = useToast();

  const createAnalysisMutation = useMutation({
    mutationFn: async (companyName: string) => {
      const response = await apiRequest("POST", "/api/analyses", { companyName });
      return response.json();
    },
    onSuccess: (data) => {
      onAnalysisStart(data.id);
      toast({
        title: "Analysis Started",
        description: `Starting AI analysis for ${companyName}...`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to start analysis. Please try again.",
        variant: "destructive",
      });
      console.error("Analysis creation failed:", error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) {
      toast({
        title: "Invalid Input",
        description: "Please enter a company name.",
        variant: "destructive",
      });
      return;
    }
    createAnalysisMutation.mutate(companyName.trim());
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="max-w-2xl">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Company Analysis</h2>
        <form onSubmit={handleSubmit} className="flex gap-4">
          <div className="flex-1">
            <Label htmlFor="company-name" className="block text-sm font-medium text-slate-700 mb-2">
              Company Name
            </Label>
            <Input
              type="text"
              id="company-name"
              placeholder="e.g., Target, Home Depot, Best Buy..."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
              disabled={isLoading || createAnalysisMutation.isPending}
            />
          </div>
          <div className="flex items-end">
            <Button
              type="submit"
              disabled={isLoading || createAnalysisMutation.isPending}
              className="px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              {isLoading || createAnalysisMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <i className="fas fa-chart-line"></i>
                  Generate Heat Map
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
