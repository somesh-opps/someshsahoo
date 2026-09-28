import { useState, lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ClickSpark from "@/components/ClickSpark";
import { InitialLoader } from "@/components/InitialLoader";
import { GlobalNavbar } from "@/components/GlobalNavbar";
import Index from "./pages/Index";

const Achievements = lazy(() => import("./pages/Achievements"));
const Certificates = lazy(() => import("./pages/Certificates"));
const Guestbook = lazy(() => import("./pages/Guestbook"));
const Projects = lazy(() => import("./pages/Projects"));
const Resume = lazy(() => import("./pages/Resume"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      {isLoading ? (
        <InitialLoader onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          <ClickSpark
            sparkColor="#fff"
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={400}
          >
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                {/* ── Single Global Navbar — rendered once, visible on every route ── */}
                <GlobalNavbar />
                
                <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>}>
                  <Routes>
                    <Route path="/"              element={<Index />} />
                    <Route path="/achievements"  element={<Achievements />} />
                    <Route path="/certificates"  element={<Certificates />} />
                    <Route path="/experience"    element={<Navigate to="/#experience" replace />} />
                    <Route path="/guestbook"     element={<Guestbook />} />
                    <Route path="/projects"      element={<Projects />} />
                    <Route path="/resume"        element={<Resume />} />
                    <Route path="*"              element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </TooltipProvider>
          </ClickSpark>
        </>
      )}
    </QueryClientProvider>
  );
};

export default App;

