import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CookieConsentBanner } from "./components/CookieConsentBanner";
import { restoreConsent, trackPageView } from "./lib/analytics";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Resources = lazy(() => import("./pages/Resources"));
const OWASPLinks = lazy(() => import("./pages/OWASPLinks"));
const AgenticEngineering = lazy(() => import("./pages/AgenticEngineering"));

const queryClient = new QueryClient();

const RouteAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    trackPageView(
      `${location.pathname}${location.search}`,
      document.title || "Security Checklist",
    );
  }, [location.pathname, location.search]);

  return null;
};

const App = () => {
  useEffect(() => {
    restoreConsent();
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <BrowserRouter>
            <RouteAnalytics />
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/owasp-links" element={<OWASPLinks />} />
                <Route
                  path="/agentic-engineering"
                  element={<AgenticEngineering />}
                />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
          <CookieConsentBanner />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default App;
