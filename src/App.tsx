import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CursorAura } from "@/components/CursorAura";
import { InitialLoader } from "@/components/InitialLoader";
import { Navigation } from "@/components/Navigation";
import Achievements from "./pages/Achievements";
import Certificates from "./pages/Certificates";
import Experience from "./pages/Experience";
import Guestbook from "./pages/Guestbook";
import Projects from "./pages/Projects";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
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
          <CursorAura />
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Navigation />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/certificates" element={<Certificates />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/guestbook" element={<Guestbook />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </>
      )}
    </QueryClientProvider>
  );
};

export default App;
