import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ClickSpark from "@/components/ClickSpark";
import { InitialLoader } from "@/components/InitialLoader";
import { GlobalNavbar } from "@/components/GlobalNavbar";
import Achievements from "./pages/Achievements";
import Certificates from "./pages/Certificates";
import Guestbook from "./pages/Guestbook";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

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
              </BrowserRouter>
            </TooltipProvider>
          </ClickSpark>
        </>
      )}
    </QueryClientProvider>
  );
};

export default App;
