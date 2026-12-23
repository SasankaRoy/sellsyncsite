import { Suspense, lazy, useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SEO_REDIRECTS } from "@/lib/page-seo";
import Loader from "@/components/ui/loader";

import RouteGuard from "@/components/ui/route-guard";

import ScrollToAnchor from "@/components/ScrollToAnchor";

const BuilderLayout = lazy(() => import("./components/builder/BuilderLayout"));
const Admin = lazy(() => import("./pages/Admin"));
const Index = lazy(() => import("./pages/Index"));
const UserDashboard = lazy(() => import("./pages/UserDashboard"));
const FAQ = lazy(() => import("./pages/FAQ"));
const NotFound = lazy(() => import("./pages/NotFound"));
const DemoPage = lazy(() => import("./pages/DemoPage"));
const HardwarePage = lazy(() => import("./pages/HardwarePage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const FeaturesPage = lazy(() => import("./pages/FeaturesPage"));
const SwitchPage = lazy(() => import("./pages/SwitchPage"));
const ComparePage = lazy(() => import("./pages/ComparePage"));
const CompareDetailPage = lazy(() => import("./pages/CompareDetailPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const IndustriesPage = lazy(() => import("./pages/IndustriesPage"));
const IndustryDetailPage = lazy(() => import("./pages/IndustryDetailPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const FeatureDetailPage = lazy(() => import("./pages/FeatureDetailPage"));
const UserGuidesPage = lazy(() => import("./pages/UserGuidesPage"));
const WhatsNewPage = lazy(() => import("./pages/WhatsNewPage"));
const VideoTutorialsPage = lazy(() => import("./pages/VideoTutorialsPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));

const queryClient = new QueryClient();

/**
 * Once the first page has loaded and the browser is idle, download the code for the
 * main site pages in the background, so clicking around the site opens pages instantly.
 */
const PREFETCH_PAGES = [
  () => import("./pages/Index"),
  () => import("./pages/ProductsPage"),
  () => import("./pages/HardwarePage"),
  () => import("./pages/PricingPage"),
  () => import("./pages/DemoPage"),
  () => import("./pages/FeaturesPage"),
  () => import("./pages/FeatureDetailPage"),
  () => import("./pages/IndustriesPage"),
  () => import("./pages/IndustryDetailPage"),
  () => import("./pages/ProductDetailPage"),
  () => import("./pages/ContactPage"),
  () => import("./pages/AboutPage"),
  () => import("./pages/ComparePage"),
  () => import("./pages/SwitchPage"),
  () => import("./pages/BlogPage"),
];

function PrefetchPages() {
  useEffect(() => {
    // Respect data-saver and very slow connections.
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /2g/.test(conn?.effectiveType ?? "")) return;
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = (cb: () => void) => (hasIdle ? window.requestIdleCallback(cb, { timeout: 4000 }) : setTimeout(cb, 2500));
    let handle: number | ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      handle = idle(() => {
        PREFETCH_PAGES.reduce<Promise<unknown>>((chain, load) => chain.then(() => load().catch(() => undefined)), Promise.resolve());
      });
    };
    // Wait until the current page (including its images) has finished loading first.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (handle === undefined) return;
      if (hasIdle) window.cancelIdleCallback(handle as number);
      else clearTimeout(handle as ReturnType<typeof setTimeout>);
    };
  }, []);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <Sonner />
    {/* v7_startTransition keeps the current page on screen while the next page loads */}
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToAnchor />
      <PrefetchPages />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<BuilderLayout />}>
            <Route path="/builder" element={<RouteGuard />}>
              <Route index element={<Admin />} />
            </Route>
            <Route path="/admin" element={<Admin />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/website" element={<UserDashboard />} />
          </Route>
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/hardware" element={<HardwarePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/features/:slug" element={<FeatureDetailPage />} />
          <Route path="/user-guides" element={<UserGuidesPage />} />
          <Route path="/whats-new" element={<WhatsNewPage />} />
          <Route path="/video-tutorials" element={<VideoTutorialsPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/compare/:slug" element={<CompareDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/" element={<Index />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/switch" element={<SwitchPage />} />
          {/* Short URLs from the SEO plan, see src/lib/page-seo.ts */}
          {Object.entries(SEO_REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
