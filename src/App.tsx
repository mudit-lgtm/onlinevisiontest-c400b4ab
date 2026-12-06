import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import { testPages } from "./data/testPages";
import { dmvStates } from "./data/dmvStates";

// Code-split every route except "/" (the homepage, which must render
// immediately for LCP). This keeps the homepage bundle free of the state/test
// detail-page code, and keeps each detail page free of the homepage's
// section components.
const TestPage = lazy(() => import("./pages/TestPage"));
const DmvStatePage = lazy(() => import("./pages/DmvStatePage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Index />} />
              {testPages.map((p) => (
                <Route key={p.slug} path={`/${p.slug}`} element={<TestPage />} />
              ))}
              {dmvStates.map((s) => (
                <Route key={s.slug} path={`/${s.slug}`} element={<DmvStatePage />} />
              ))}
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
