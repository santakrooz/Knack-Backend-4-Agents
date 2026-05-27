import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import CreateApp from "@/pages/CreateApp";
import AppBuilder from "@/pages/AppBuilder";
import ClassicAppBuilder from "@/pages/ClassicAppBuilder";
import PatientPortalLive from "@/pages/PatientPortalLive";
import StaffSchedulingLive from "@/pages/StaffSchedulingLive";
import KnackAIBuilder from "@/pages/KnackAIBuilder";
import LovableAppBuilder from "@/pages/LovableAppBuilder";
import AccountPage from "@/pages/AccountPage";
import SecurityPage from "@/pages/SecurityPage";
import BillingPage from "@/pages/BillingPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/create" component={CreateApp} />
      <Route path="/account" component={AccountPage} />
      <Route path="/security" component={SecurityPage} />
      <Route path="/billing" component={BillingPage} />
      <Route path="/app/ai/:id/live" component={PatientPortalLive} />
      <Route path="/app/cc/:id/live" component={PatientPortalLive} />
      <Route path="/app/lovable/:id/live" component={PatientPortalLive} />
      <Route path="/app/classic/:id/live" component={StaffSchedulingLive} />
      <Route path="/app/ai/:id" component={KnackAIBuilder} />
      <Route path="/app/cc/:id" component={AppBuilder} />
      <Route path="/app/lovable/:id" component={LovableAppBuilder} />
      <Route path="/app/classic/:id" component={ClassicAppBuilder} />
      <Route path="/app/:id" component={AppBuilder} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
