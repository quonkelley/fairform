import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Import all pages
import { Register } from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import CaseDetails from "@/pages/CaseDetails";
import FormFill from "@/pages/FormFill";

function Router() {
  return (
    <Switch>
      {/* Authentication */}
      <Route path="/" component={Register} />
      <Route path="/register" component={Register} />
      
      {/* Main App Routes */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/cases/:id" component={CaseDetails} />
      <Route path="/cases/:id/form" component={FormFill} />
      
      {/* Fallback to 404 */}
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
