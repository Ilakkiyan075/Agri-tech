import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import CropAnalysis from "./pages/CropAnalysis";
import Agnews from "./pages/Agnews";
import CropMarket from "./pages/CropMarket";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import { UserProvider } from "./contexts/UserContext";

const queryClient = new QueryClient();

const AppContent = () => {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main className="pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/crop-analysis" element={<CropAnalysis />} />
          <Route path="/agnews" element={<Agnews />} />
          <Route path="/crop-market" element={<CropMarket />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
