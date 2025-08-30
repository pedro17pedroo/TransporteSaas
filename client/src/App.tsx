import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/LandingPage";
import PlansPage from "@/pages/PlansPage";
import CheckoutFlow from "@/pages/CheckoutFlow";
import Dashboard from "@/pages/admin/Dashboard";
import TrafficPanel from "@/pages/admin/TrafficPanel";
import StockManagement from "@/pages/admin/StockManagement";
import CommercialSchedule from "@/pages/admin/CommercialSchedule";
import ServiceSchedule from "@/pages/admin/ServiceSchedule";
import StorageManagement from "@/pages/admin/StorageManagement";
import AdministrativeManagement from "@/pages/admin/AdministrativeManagement";
import Treasury from "@/pages/admin/Treasury";
import Settings from "@/pages/admin/Settings";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={LandingPage} />
      <Route path="/plans" component={PlansPage} />
      <Route path="/checkout/:step?" component={CheckoutFlow} />
      
      {/* Admin Routes */}
      <Route path="/admin" component={Dashboard} />
      <Route path="/admin/dashboard" component={Dashboard} />
      <Route path="/admin/traffic" component={TrafficPanel} />
      <Route path="/admin/stock" component={StockManagement} />
      <Route path="/admin/commercial" component={CommercialSchedule} />
      <Route path="/admin/services" component={ServiceSchedule} />
      <Route path="/admin/storage" component={StorageManagement} />
      <Route path="/admin/administrative" component={AdministrativeManagement} />
      <Route path="/admin/treasury" component={Treasury} />
      <Route path="/admin/settings" component={Settings} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
