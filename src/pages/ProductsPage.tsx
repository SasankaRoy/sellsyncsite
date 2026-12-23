import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Cloud, CreditCard, MonitorSmartphone } from "lucide-react"
import FeaturedProductSection from "@/components/ui/featured-product-section"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { HardwareStage } from "@/components/site/page-visuals"
import { SectionHeader } from "@/components/site/section-header"
import { CapabilityStrip, FinalCTA } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"

const PILLARS = [
  {
    icon: Cloud,
    title: "Cloud POS Software",
    description:
      "Fast checkout, real-time inventory, customer loyalty, reporting and multi-store control, in one easy-to-use platform.",
    link: { label: "Explore features", to: "/features" },
  },
  {
    icon: MonitorSmartphone,
    title: "Retail-Ready Hardware",
    description:
      "Touchscreen terminals, barcode scanners, receipt printers and cash drawers that work with SellSync out of the box.",
    link: { label: "View hardware", to: "/hardware" },
  },
  {
    icon: CreditCard,
    title: "Payments & Add-ons",
    description:
      "Accept every major payment method and add tools like automated upselling as your store grows.",
    link: { label: "See pricing", to: "/pricing" },
  },
]

export default function ProductsPage() {
  return (
    <SiteLayout
      title="Products"
      description="SellSync cloud POS software, retail-ready hardware and payments: everything you need to run a modern retail store."
    >
      <PageHero
        breadcrumb="Products"
        eyebrow="Retail POS Software"
        title={
          <>
            Software and Hardware, <span className="text-brand-orange">Built to Work Together.</span>
          </>
        }
        description="A complete point of sale system for modern retail stores: cloud retail POS software, retail-grade hardware and integrated payments from one partner."
        secondaryAction={{ label: "See Pricing", to: "/pricing" }}
        visual={<HardwareStage />}
      />

      <CapabilityStrip />

      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow="The SellSync platform"
            title="Three Parts, One Seamless System"
            description="Pick what you need today and add more as your business grows."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, description, link }, index) => (
              <motion.article
                key={title}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.08 }}
                className="brand-card flex h-full flex-col p-6 md:p-8"
              >
                <span className="brand-icon-tile">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-ink">{title}</h3>
                <p className="mt-2 flex-1 text-base leading-[1.5] text-brand-muted">{description}</p>
                <Link
                  to={link.to}
                  className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-brand-blue hover:underline"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProductSection variant="brand" />

      <FinalCTA className="bg-brand-soft" />
    </SiteLayout>
  )
}
