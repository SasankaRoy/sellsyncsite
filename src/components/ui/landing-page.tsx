import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Calendar, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import AboutUsSection from "@/components/ui/about-us-section"
import { Pricing } from "@/components/ui/pricing-cards"
import { RetailStoreDemo } from "@/components/ui/retail-store-demo"
import FeaturedProductSection from "@/components/ui/featured-product-section"
import { HeroPosMockup } from "@/components/ui/hero-pos-mockup"
import { SiteLayout } from "@/components/site/site-layout"
import { ctaButton, onDarkButton } from "@/components/site/brand"
import {
  CapabilityStrip,
  DemoRequestSection,
  FeaturesGallery,
  FinalCTA,
  HardwareKitSection,
  HomeFAQ,
  WhyChooseSection,
} from "@/components/site/sections"
import { cn } from "@/lib/utils"

/**
 * Landing page. Each section also has its own page (/products, /features,
 * /hardware, /industries, /pricing, /contact) built from the same components
 * in src/components/site. Section ids are kept so old "/#section" links still work.
 */
export function SellSyncPOS() {
  return (
    <SiteLayout>
      <section id="hero" className="relative overflow-hidden bg-brand-navy pt-20 text-white">
        {/* Real POS checkout photo, blended into the navy */}
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?fm=jpg&q=70&w=2400&ixlib=rb-4.1.0"
            alt=""
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#071C35_0%,rgba(7,28,53,0.94)_38%,rgba(7,28,53,0.72)_70%,rgba(7,28,53,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_80%_40%,rgba(7,88,199,0.45),transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-navy to-transparent" />
        </div>

        <div className="brand-container relative grid grid-cols-1 items-center gap-12 pb-16 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:pb-20 lg:pt-16 xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky/60 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-brand-sky" />
              The all-in-one retail POS platform
            </span>

            <h1 className="mt-6 text-[34px] font-extrabold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-[44px] xl:text-[56px]">
              Run Your Store Smarter. Grow Your Business <span className="text-brand-orange">Faster.</span>
            </h1>

            <p className="mt-6 max-w-[560px] text-base leading-[1.5] text-white/85 md:text-lg">
              Powerful cloud-based POS with inventory, ordering, reporting, customer loyalty and retail-ready
              hardware, built for modern retailers across the USA.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className={cn(ctaButton, "h-14 px-7 text-[17px]")}>
                <Link to="/demo">
                  <Calendar className="h-5 w-5" />
                  Book a Free Demo
                </Link>
              </Button>
              <Button asChild className={cn(onDarkButton, "h-14 px-7 text-[17px]")}>
                <Link to="/features">
                  Explore Features
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {["Easy to Use", "Cloud-Based", "Built to Grow"].map((point) => (
                <li key={point} className="flex items-center gap-2 text-base font-medium text-white/90">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-brand-navy">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            {/* Trust row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8">
              {[
                { value: "500+", label: "Retail partners" },
                { value: "1,000+", label: "Stores served" },
                { value: "98%", label: "Customer satisfaction" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-xl font-bold text-white sm:text-2xl">{s.value}</p>
                  <p className="text-xs leading-snug text-white/70 sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <HeroPosMockup />
          </motion.div>
        </div>
      </section>

      <CapabilityStrip />

      <AboutUsSection />

      <section id="products" className="scroll-mt-20">
        <FeaturedProductSection variant="brand" />
      </section>

      <section id="features" className="scroll-mt-20">
        <FeaturesGallery />
      </section>

      <HardwareKitSection />

      <section id="industries" className="scroll-mt-20">
        <RetailStoreDemo />
      </section>

      <WhyChooseSection />

      <section id="pricing" className="scroll-mt-20 bg-brand-soft">
        <Pricing />
      </section>

      <DemoRequestSection />

      <HomeFAQ />

      <FinalCTA />
    </SiteLayout>
  )
}
