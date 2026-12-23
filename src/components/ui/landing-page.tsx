import AboutUsSection from "@/components/ui/about-us-section"
import { Pricing } from "@/components/ui/pricing-cards"
import { RetailStoreDemo } from "@/components/ui/retail-store-demo"
import FeaturedProductSection from "@/components/ui/featured-product-section"
import { SiteLayout } from "@/components/site/site-layout"
import { HomeHero, HomeHighlights, HomeIndustriesStrip } from "@/components/site/home-hero"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { ContactSection } from "@/components/site/contact-section"
import { DeliveryIntegrationsSection } from "@/components/site/delivery-integrations"
import { ReasonsSection, SoftwareHardwareSection } from "@/components/site/solutions-section"
import {
  CapabilityStrip,
  DemoRequestSection,
  FeaturesGallery,
  FinalCTA,
  HardwareKitSection,
  HomeFAQ,
} from "@/components/site/sections"

/**
 * Landing page. Each section also has its own page (/products, /features,
 * /hardware, /industries, /pricing, /contact) built from the same components
 * in src/components/site. Section ids are kept so old "/#section" links still work.
 */
export function SellSyncPOS() {
  return (
    <SiteLayout>
      {/* Hero block from the design: hero, capability strip, industries, highlights */}
      <HomeHero />

      <CapabilityStrip />

      <HomeIndustriesStrip />

      <HomeHighlights />

      <AboutUsSection />

      <SoftwareHardwareSection />

      {/* <section id="products" className="scroll-mt-20">
        <FeaturedProductSection variant="brand" />
      </section> */}

      <section id="features" className="scroll-mt-20">
        <FeaturesGallery />
      </section>
      <DeliveryIntegrationsSection />

      <HardwareKitSection />

      <section id="industries" className="scroll-mt-20">
        <RetailStoreDemo />
      </section>

      <ReasonsSection />

      <section id="pricing" className="scroll-mt-20 bg-brand-soft">
        <Pricing />
      </section>

      <TestimonialsSection />

      <DemoRequestSection />

      <HomeFAQ />

      <ContactSection className="bg-white" />

      <FinalCTA />
    </SiteLayout>
  )
}
