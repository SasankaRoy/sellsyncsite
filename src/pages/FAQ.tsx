import FAQs from "@/components/ui/text-reveal-faqs";
import { SiteLayout } from "@/components/site/site-layout";
import { PageHero } from "@/components/site/page-hero";
import { ContactSection } from "@/components/site/contact-section";
import { FinalCTA } from "@/components/site/sections";

export default function FAQPage() {
  return (
    <SiteLayout
      title="FAQ"
      description="Answers to common questions about SellSync POS: setup, pricing, hardware, multi-store management, security and support."
    >
      <PageHero
        breadcrumb="FAQ"
        eyebrow="Help Center"
        title={
          <>
            Frequently Asked <span className="text-brand-orange">Questions.</span>
          </>
        }
        description="Find quick answers about getting started with SellSync, hardware, pricing, data security and day-to-day use."
        secondaryAction={{ label: "Contact Support", to: "/contact" }}
      />

      <FAQs />

      <ContactSection className="bg-white" />

      <FinalCTA />
    </SiteLayout>
  );
}
