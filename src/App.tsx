import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { MobileDashboard } from "./pages/MobileDashboard";
import { StationDetail } from "./pages/StationDetail";
import { StationList } from "./pages/StationList";
import NotFound from "./pages/NotFound";
import { Export } from "./pages/Export";
import { Maps } from "./pages/Maps";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mobile" element={<MobileDashboard />} />
          <Route path="/stations" element={<StationList />} />
          <Route path="/station/:id" element={<StationDetail />} />
          <Route path="/export" element={<Export />} />
          <Route path="/maps" element={<Maps />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
