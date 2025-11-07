import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import FreeMode from "./pages/FreeMode";
import NotFound from "./pages/NotFound";
import SharedTemplate from "./pages/SharedTemplate";

const queryClient = new QueryClient();

const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route 
            path="/" 
            element={
              user ? <Index /> : <Navigate to="/auth" replace />
            } 
          />
          <Route 
            path="/free-mode" 
            element={
              user ? <FreeMode /> : <Navigate to="/auth" replace />
            } 
          />
          <Route 
            path="/auth" 
            element={
              user ? <Navigate to="/" replace /> : <Auth />
            } 
          />
          <Route path="/shared/:shareToken" element={<SharedTemplate />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
