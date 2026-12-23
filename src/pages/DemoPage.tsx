import { FeatureShowcase, type TabMedia } from "@/components/ui/feature-showcase";
import { SiteLayout } from "@/components/site/site-layout";
import { PageHero } from "@/components/site/page-hero";
import { DemoRequestSection } from "@/components/site/sections";
import { SectionHeader } from "@/components/site/section-header";
import { DemoVideoPlayer } from "@/components/site/demo-video";
import { DEMO_VIDEO } from "@/components/site/demo-video-data";

export default function DemoPage() {
  const tabs: TabMedia[] = [
    {
      value: "pos",
      label: "POS System",
      src: "/dashboard/sellsync-seller-checkout-cart.webp",
      alt: "SellSync checkout screen with items in the cart",
      type: "image",
      fit: "contain"
    },
    {
      value: "builder",
      label: "Website Builder",
      // Video: Close up of working on a laptop/designing
      src: "https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_25fps.mp4",
      alt: "Website Template Builder Demo",
      type: "video"
    },
    {
      value: "dashboard",
      label: "Unified Dashboard",
      src: "/dashboard/sellsync-admin-sales-dashboard.webp",
      alt: "SellSync admin dashboard showing the sales overview",
      type: "image",
      fit: "contain"
    },
  ];

  return (
    <SiteLayout
      title="Book a Free Demo"
      description="See SellSync POS in action. Book a free, personalized demo of checkout, inventory, reporting and the website builder."
    >
      <PageHero
        breadcrumb="Demo"
        eyebrow="Retail POS Demo"
        title={
          <>
            See SellSync in Action. <span className="text-brand-orange">Book Your Free Demo.</span>
          </>
        }
        description="Book a free retail POS demo. Tell us about your store and we'll walk you through checkout, inventory, reporting and more, set up the way you sell."
        secondaryAction={{ label: "See Pricing", to: "/pricing" }}
      />

      {/* Product tour video */}
      <section id="tour" className="brand-section scroll-mt-24 bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow={`Product tour · ${DEMO_VIDEO.duration}`}
            title={
              <>
                Watch SellSync <span className="text-brand-orange">in Action.</span>
              </>
            }
            description="A short walk-through of the SellSync dashboard. Then book a live demo to see it set up for your store."
            className="mb-8 md:mb-10"
          />
          <div className="mx-auto max-w-4xl shadow-[0_24px_60px_-28px_rgba(7,28,53,0.45)]">
            <DemoVideoPlayer />
          </div>
        </div>
      </section>

      <DemoRequestSection />

      <div className="bg-brand-soft">
        <FeatureShowcase
          className="bg-transparent"
          eyebrow="Live Demo"
          title={
            <>
              <span className="block pb-1 text-brand-navy">Unified Retail</span>
              <span className="block pb-1 text-brand-orange">Management: POS & Website Builder</span>
            </>
          }
          description="Experience how SellSync bridges the gap between your physical store and online presence. Manage inventory, sales, and your website all from one platform."
          stats={["Real-time Sync", "Drag & Drop Builder", "Guided Setup"]}
          steps={[
            {
              id: "step-1",
              title: "Fast, Intuitive POS",
              text: "Process transactions in seconds with our touch-friendly interface. Handle cash, cards, and mobile payments effortlessly while syncing inventory in real-time.",
            },
            {
              id: "step-2",
              title: "No-Code Website Builder",
              text: "Create a stunning online store in minutes. Drag and drop components, customize colors to match your brand, and publish with one click. No coding required.",
            },
            {
              id: "step-3",
              title: "Centralized Management",
              text: "Track sales from both your physical store and website in one dashboard. Get real-time insights into best-selling products, staff performance, and revenue trends.",
            },
          ]}
          tabs={tabs}
          defaultTab="pos"
          panelMinHeight={600}
        />
      </div>
    </SiteLayout>
  );
}