import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, CalendarCheck, LifeBuoy, MapPin } from "lucide-react"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { DemoRequestSection, HomeFAQ } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"
import { ContactSection } from "@/components/site/contact-section"

const OPTIONS = [
  {
    icon: CalendarCheck,
    title: "Book a live demo",
    text: "See SellSync in action with a product specialist. Takes about 15 minutes.",
    link: { label: "Book a free demo", to: "/demo" },
  },
  {
    icon: LifeBuoy,
    title: "Get answers fast",
    text: "Setup, hardware, payments and account questions, answered in our help center.",
    link: { label: "Browse FAQs", to: "/faq" },
  },
  {
    icon: MapPin,
    title: "Visit our office",
    text: "102 South Old Belair Road, Grovetown, GA 30813",
  },
]

export default function ContactPage() {
  return (
    <SiteLayout
      title="Contact"
      description="Contact SellSync to book a free POS demo, get a hardware quote or ask about plans for your retail store."
    >
      <PageHero
        breadcrumb="Contact"
        eyebrow="Sales & Support"
        title={
          <>
            Let's Talk About <span className="text-brand-orange">Your Store.</span>
          </>
        }
        description="Questions about SellSync POS? Tell us what you need and our team will tailor a demo, plan and hardware setup for your business."
        secondaryAction={{ label: "Browse FAQs", to: "/faq" }}
      />

      <section className="border-b border-brand-divider bg-brand-soft py-12 md:py-16">
        <div className="brand-container grid grid-cols-1 gap-6 md:grid-cols-3">
          {OPTIONS.map(({ icon: Icon, title, text, link }, index) => (
            <motion.div
              key={title}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.08 }}
              className="brand-card flex h-full flex-col p-6"
            >
              <span className="brand-icon-tile">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-brand-ink">{title}</h2>
              <p className="mt-2 flex-1 text-base leading-[1.5] text-brand-muted">{text}</p>
              {link && (
                <Link
                  to={link.to}
                  className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-brand-blue hover:underline"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      <ContactSection className="bg-white" />

      <DemoRequestSection />

      <HomeFAQ />
    </SiteLayout>
  )
}
