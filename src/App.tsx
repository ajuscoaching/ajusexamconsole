import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ExamProvider } from "@/context/ExamContext";
import { Header } from "@/components/Header";
import Landing from "./pages/Landing";
import Tests from "./pages/Tests";
import Instructions from "./pages/Instructions";
import ParentInstructions from "./pages/ParentInstructions";
import ExamTimer from "./pages/ExamTimer";
import Completion from "./pages/Completion";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ExamProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/tests" element={<Tests />} />
            <Route path="/instructions" element={<Instructions />} />
            <Route path="/parent" element={<ParentInstructions />} />
            <Route path="/exam" element={<ExamTimer />} />
            <Route path="/complete" element={<Completion />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ExamProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
