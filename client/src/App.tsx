import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { AuthProvider } from "@/components/AuthProvider";
import PrivateRoute from "@/components/PrivateRoute";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/LandingPage";
import PlansPage from "@/pages/PlansPage";
import CheckoutFlow from "@/pages/CheckoutFlow";
import LoginPage from "@/pages/LoginPage";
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
      <Route path="/login" component={LoginPage} />
      
      {/* Protected Admin Routes */}
      <Route path="/admin" component={() => (
        <PrivateRoute requiredRole="collaborator">
          <Dashboard />
        </PrivateRoute>
      )} />
      <Route path="/admin/dashboard" component={() => (
        <PrivateRoute requiredRole="collaborator">
          <Dashboard />
        </PrivateRoute>
      )} />
      <Route path="/admin/traffic" component={() => (
        <PrivateRoute requiredRole="collaborator">
          <TrafficPanel />
        </PrivateRoute>
      )} />
      <Route path="/admin/stock" component={() => (
        <PrivateRoute requiredRole="collaborator">
          <StockManagement />
        </PrivateRoute>
      )} />
      <Route path="/admin/commercial" component={() => (
        <PrivateRoute requiredRole="collaborator">
          <CommercialSchedule />
        </PrivateRoute>
      )} />
      <Route path="/admin/services" component={() => (
        <PrivateRoute requiredRole="collaborator">
          <ServiceSchedule />
        </PrivateRoute>
      )} />
      <Route path="/admin/storage" component={() => (
        <PrivateRoute requiredRole="admin">
          <StorageManagement />
        </PrivateRoute>
      )} />
      <Route path="/admin/administrative" component={() => (
        <PrivateRoute requiredRole="admin">
          <AdministrativeManagement />
        </PrivateRoute>
      )} />
      <Route path="/admin/treasury" component={() => (
        <PrivateRoute requiredRole="admin">
          <Treasury />
        </PrivateRoute>
      )} />
      <Route path="/admin/settings" component={() => (
        <PrivateRoute requiredRole="admin">
          <Settings />
        </PrivateRoute>
      )} />
      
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
          <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
