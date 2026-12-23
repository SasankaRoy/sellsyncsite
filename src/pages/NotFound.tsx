import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/site-layout";
import { gradientCtaButton, outlineButton } from "@/components/site/brand";
import { cn } from "@/lib/utils";

const POPULAR_LINKS = [
  { label: "Products", to: "/products" },
  { label: "Features", to: "/features" },
  { label: "Hardware", to: "/hardware" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <SiteLayout title="Page Not Found">
      <section className="relative overflow-hidden bg-brand-soft px-4 pb-20 pt-36 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(55%_70%_at_50%_0%,rgba(21,159,210,0.16),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-xl text-center">
          <p className="text-[96px] font-extrabold leading-none tracking-tight text-brand-blue sm:text-[128px]">404</p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">Page Not Found</h1>
          <p className="mt-3 text-lg text-brand-muted">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <p className="mt-4 inline-block rounded-lg border border-brand-line bg-white px-3 py-1.5 font-mono text-sm text-brand-muted">
            {location.pathname}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild className={cn("h-12 px-6 text-base", gradientCtaButton)}>
              <Link to="/">
                <Home className="h-5 w-5" />
                Go Home
              </Link>
            </Button>
            <Button type="button" onClick={() => window.history.back()} className={cn("h-12 px-6 text-base", outlineButton)}>
              <ArrowLeft className="h-5 w-5" />
              Go Back
            </Button>
          </div>

          <nav aria-label="Popular pages" className="mt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-muted">Popular pages</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {POPULAR_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-block rounded-full border border-brand-line bg-white px-4 py-1.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </SiteLayout>
  );
};

export default NotFound;
