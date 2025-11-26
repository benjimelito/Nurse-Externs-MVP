import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { ExternDashboard } from "./pages/ExternDashboard";
import { ExternRosterView } from "./pages/ExternRosterView";
import { ExternProfileDetail } from "./pages/ExternProfileDetail";
import { ConversionReadinessDashboard } from "./pages/ConversionReadinessDashboard";
import { PlacementManagement } from "./pages/PlacementManagement";
import { AnalyticsDashboard } from "./pages/AnalyticsDashboard";
import { NotificationsPage } from "./pages/NotificationsPage";
import { AlertsPage } from "./pages/AlertsPage";
import { FeedbackPage } from "./pages/FeedbackPage";
import { AutomationWorkflowsPage } from "./pages/AutomationWorkflowsPage";
import { GovernancePage } from "./pages/GovernancePage";
import { LeadershipDashboard } from "./pages/LeadershipDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ExternDashboard />} />
          <Route path="/registry" element={<ExternRosterView />} />
          <Route path="/extern/:externId" element={<ExternProfileDetail />} />
          <Route path="/conversion" element={<ConversionReadinessDashboard />} />
          <Route path="/placement" element={<PlacementManagement />} />
          <Route path="/analytics" element={<AnalyticsDashboard />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/automations" element={<AutomationWorkflowsPage />} />
          <Route path="/governance" element={<GovernancePage />} />
          <Route path="/leadership" element={<LeadershipDashboard />} />
          <Route path="/trends" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
