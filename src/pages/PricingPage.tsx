import { Pricing } from "@/components/ui/pricing-cards"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { FinalCTA, HomeFAQ, WhyChooseSection } from "@/components/site/sections"
import { PlanComparisonTable } from "@/components/site/plan-comparison"

export default function PricingPage() {
  return (
    <SiteLayout
      title="Pricing"
      description="Simple SellSync POS pricing for every retail store. Compare monthly plans, add-ons and hardware bundles."
    >
      <PageHero
        breadcrumb="Pricing"
        eyebrow="Retail POS Pricing"
        title={
          <>
            Affordable Plans for <span className="text-brand-orange">Every Retail Store.</span>
          </>
        }
        description="Compare POS software plans, choose the one that fits your business size, add only the extras you need, and bundle software with hardware."
        secondaryAction={{ label: "View Hardware", to: "/hardware" }}
      />

      <section id="plans" className="bg-white">
        <Pricing showHeader={false} />
      </section>

      <PlanComparisonTable />

      <WhyChooseSection className="bg-white" />

      <HomeFAQ />

      <FinalCTA />
    </SiteLayout>
  )
}
