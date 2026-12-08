import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { CapabilityStrip, FeaturesGallery, FinalCTA, WhyChooseSection } from "@/components/site/sections"
import { HeroPosMockup } from "@/components/ui/hero-pos-mockup"

export default function FeaturesPage() {
  return (
    <SiteLayout
      title="Features"
      description="Explore SellSync POS features: fast checkout, real-time inventory, customer loyalty, reporting, multi-store management and staff permissions."
    >
      <PageHero
        breadcrumb="Features"
        eyebrow="Features"
        title={
          <>
            Every Tool Your Store Needs, <span className="text-brand-orange">in One Place.</span>
          </>
        }
        description="From the checkout counter to the back office, SellSync keeps sales, inventory, customers and staff in sync. Try the screens on the right."
        secondaryAction={{ label: "See Pricing", to: "/pricing" }}
        visual={<HeroPosMockup />}
      />

      <CapabilityStrip />

      <FeaturesGallery />

      <WhyChooseSection />

      <FinalCTA className="bg-brand-soft" />
    </SiteLayout>
  )
}
