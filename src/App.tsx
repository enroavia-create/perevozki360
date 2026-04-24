import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoadsPage from "./pages/LoadsPage";
import LoadDetailPage from "./pages/LoadDetailPage";
import CarriersPage from "./pages/CarriersPage";
import CarrierDetailPage from "./pages/CarrierDetailPage";
import ShippersPage from "./pages/ShippersPage";
import ShipperDetailPage from "./pages/ShipperDetailPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import PricingPage from "./pages/PricingPage";
import HelpPage from "./pages/HelpPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardCarrierPage from "./pages/dashboard/DashboardCarrierPage";
import DashboardShipperPage from "./pages/dashboard/DashboardShipperPage";
import DashboardAdminPage from "./pages/dashboard/DashboardAdminPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/loads" element={<LoadsPage />} />
            <Route path="/load/:id" element={<LoadDetailPage />} />
            <Route path="/carriers" element={<CarriersPage />} />
            <Route path="/carrier/:id" element={<CarrierDetailPage />} />
            <Route path="/shippers" element={<ShippersPage />} />
            <Route path="/shipper/:id" element={<ShipperDetailPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />
            <Route path="/dashboard" element={<DashboardCarrierPage />} />
            <Route path="/dashboard/carrier" element={<DashboardCarrierPage />} />
            <Route path="/dashboard/shipper" element={<DashboardShipperPage />} />
            <Route path="/dashboard/admin" element={<DashboardAdminPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;
