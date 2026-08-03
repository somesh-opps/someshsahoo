import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CursorAura } from "@/components/CursorAura";
import { InitialLoader } from "@/components/InitialLoader";
import Achievements from "./pages/Achievements.tsx";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => {
  // const [isLoading, setIsLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false); // Disabled for now

  return (
    <QueryClientProvider client={queryClient}>
      {isLoading ? (
        <InitialLoader onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* <CursorAura /> */}
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/achievements" element={<Achievements />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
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
