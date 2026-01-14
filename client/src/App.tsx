import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

function Router() {
  return (
    <Switch>
      <Route path="/">
        <div className="flex items-center justify-center min-h-screen">
          <h1 className="text-2xl font-bold text-muted-foreground">Empty Project</h1>
        </div>
      </Route>
      <Route>
        <div className="flex items-center justify-center min-h-screen text-2xl">404 Page Not Found</div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
