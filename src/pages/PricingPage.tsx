import { Pricing } from "@/components/ui/pricing-cards"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { FinalCTA, HomeFAQ, WhyChooseSection } from "@/components/site/sections"

export default function PricingPage() {
  return (
    <SiteLayout
      title="Pricing"
      description="Simple SellSync POS pricing for every retail store. Compare monthly and yearly plans, add-ons and hardware bundles."
    >
      <PageHero
        breadcrumb="Pricing"
        eyebrow="Pricing"
        title={
          <>
            Affordable Plans for <span className="text-brand-orange">Every Retail Store.</span>
          </>
        }
        description="Choose a plan that fits your business size, add only the extras you need, and bundle software with hardware."
        secondaryAction={{ label: "View Hardware", to: "/hardware" }}
      />

      <section id="plans" className="bg-white">
        <Pricing showHeader={false} />
      </section>

      <WhyChooseSection className="bg-brand-soft" />

      <HomeFAQ />

      <FinalCTA />
    </SiteLayout>
  )
}
