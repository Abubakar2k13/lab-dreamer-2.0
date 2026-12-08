import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import FreeMode from "./pages/FreeMode";
import InfiniteMode from "./pages/InfiniteMode";
import NotFound from "./pages/NotFound";
import SharedTemplate from "./pages/SharedTemplate";
import Settings from "./pages/Settings";
import PendulumLab from "./pages/PendulumLab";
import SimulationHub from "./pages/SimulationHub";
import ProjectileMotionLab from "./pages/ProjectileMotionLab";
import DoublePendulumLab from "./pages/DoublePendulumLab";
import WaveLab from "./pages/WaveLab";
import MolecularBuilder from "./pages/MolecularBuilder";
import CellExplorer from "./pages/CellExplorer";
import ReactionLab from "./pages/ReactionLab";
import SpringLab from "./pages/SpringLab";
import CircuitsLab from "./pages/CircuitsLab";
import PHTitrationLab from "./pages/PHTitrationLab";
import Roadmap from "./pages/Roadmap";
import Legal from "./pages/Legal";

const queryClient = new QueryClient();

const App = () => {
  const { user, loading, isGuest } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Allow access if user is authenticated OR in guest mode
  const isAuthenticated = user || isGuest;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route 
            path="/" 
            element={
              isAuthenticated ? <Index /> : <Navigate to="/auth" replace />
            } 
          />
          <Route 
            path="/free-mode" 
            element={
              isAuthenticated ? <FreeMode /> : <Navigate to="/auth" replace />
            } 
          />
          <Route 
            path="/infinite-mode" 
            element={
              isAuthenticated ? <InfiniteMode /> : <Navigate to="/auth" replace />
            } 
          />
          <Route
            path="/simulations/pendulum"
            element={
              isAuthenticated ? <PendulumLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/simulations/projectile"
            element={
              isAuthenticated ? <ProjectileMotionLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/simulations/double-pendulum"
            element={
              isAuthenticated ? <DoublePendulumLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/simulations/waves"
            element={
              isAuthenticated ? <WaveLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/simulations/spring"
            element={
              isAuthenticated ? <SpringLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/simulations/circuits"
            element={
              isAuthenticated ? <CircuitsLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/simulations/ph-titration"
            element={
              isAuthenticated ? <PHTitrationLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/simulations"
            element={
              isAuthenticated ? <SimulationHub /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/roadmap"
            element={
              isAuthenticated ? <Roadmap /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/chemistry/molecular-builder"
            element={
              isAuthenticated ? <MolecularBuilder /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/biology/cell-explorer"
            element={
              isAuthenticated ? <CellExplorer /> : <Navigate to="/auth" replace />
            }
          />
          <Route
            path="/chemistry/reaction-lab"
            element={
              isAuthenticated ? <ReactionLab /> : <Navigate to="/auth" replace />
            }
          />
          <Route 
            path="/settings" 
            element={
              isAuthenticated ? <Settings /> : <Navigate to="/auth" replace />
            } 
          />
          <Route path="/terms" element={<Legal />} />
          <Route path="/privacy" element={<Legal />} />
          <Route 
            path="/auth" 
            element={
              isAuthenticated ? <Navigate to="/" replace /> : <Auth />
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
