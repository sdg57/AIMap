import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import AIOpportunities from "@/pages/AIOpportunities";
import CloudStrategy from "@/pages/CloudStrategy";
import PlaybookDetail from "@/pages/PlaybookDetail";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ai-opportunities" component={AIOpportunities} />
      <Route path="/cloud-strategy" component={CloudStrategy} />
      <Route path="/playbook/:id" component={PlaybookDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
