import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, BadgeDollarSign, Fingerprint, Monitor, ScanLine, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import FeaturedProductSection from "@/components/ui/featured-product-section"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { HardwareStage } from "@/components/site/page-visuals"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA, HardwareKitSection } from "@/components/site/sections"
import { ctaButton, outlineButton, reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

const DIFFERENCE = [
  {
    icon: BadgeDollarSign,
    title: "No Surprise Fees",
    text: "With SellSync, there are no hidden fees or binding contracts. You're free to cancel anytime without incurring any charges.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Included",
    text: "SellSync POS bundles come with a 3-year warranty (options for 4 or 5 years are available), ensuring peace of mind. This includes next-business-day peripheral replacement and on-site technician support for repairs or replacements.",
  },
]

const LEASE_OPTIONS = [
  {
    title: "Lease new equipment",
    text: "Enjoy a hassle-free, budget-friendly exchange and upgrade to the latest hardware every 3 or 4 years.",
  },
  {
    title: "Lease to own",
    text: "Lease hardware for an affordable rate, and after 3 or 4 years, buy it back for only $1 to own it outright.",
  },
]

const DISPLAY_FEATURES = [
  {
    icon: ScanLine,
    title: "2D Barcode Scanner",
    text: "Easily scan licenses and products on the fly with a built-in scanner.",
  },
  {
    icon: Monitor,
    title: "Digital Signage Integration",
    text: "Showcase and schedule eye-catching digital displays. No extra hardware needed!",
  },
  {
    icon: Fingerprint,
    title: "Biometric Fingerprint Scanner",
    text: "Improve security of employee logins with personalized permissions and a simple clock-in/out process.",
  },
]

const PARTNERS = [
  { name: "HP", src: "/assets/logos/hp-logo.png" },
  { name: "PAX", src: "/assets/logos/pax-logo.svg" },
  { name: "Zebra", src: "/assets/logos/zebra-logo.png" },
  { name: "Unitech", src: "/assets/logos/unitech-logo.svg" },
]

export default function HardwarePage() {
  return (
    <SiteLayout
      title="Hardware"
      description="Retail-ready POS hardware from SellSync: touchscreen terminals, barcode scanners, receipt printers, cash drawers and payment terminals, with warranty and lease options."
    >
      <PageHero
        breadcrumb="Hardware"
        eyebrow="Hardware"
        title={
          <>
            Retail-Ready Hardware That <span className="text-brand-orange">Works Out of the Box.</span>
          </>
        }
        description="Terminals, scanners, printers, cash drawers and payment devices, configured for SellSync and backed by warranty and flexible lease options."
        secondaryAction={{ label: "Contact Sales", to: "/contact" }}
        visual={<HardwareStage />}
      />

      <HardwareKitSection />

      {/* The SellSync POS difference */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader eyebrow="Peace of mind" title="The SellSync POS Difference You'll Enjoy" />
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENCE.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.08 }}
                className="brand-card p-6 md:p-8"
              >
                <span className="brand-icon-tile h-14 w-14">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-ink md:text-2xl">{title}</h3>
                <p className="mt-3 text-base leading-[1.5] text-brand-muted">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product catalog */}
      <FeaturedProductSection variant="brand" />

      {/* Lease options */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div {...reveal} className="overflow-hidden rounded-[14px] border border-brand-line bg-white">
            <img
              src="https://cdn-jgbln.nitrocdn.com/pGVUzxswVhZZvBNINwSqErPDBHkaqMDe/assets/images/optimized/rev-621b940/goftx.com/wp-content/uploads/2025/01/Hardware-Options.png"
              alt="Affordable POS hardware options"
              loading="lazy"
              className="w-full object-cover"
            />
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
            <span className="brand-eyebrow">Flexible plans</span>
            <h2 className="brand-h2 mt-4">Affordable Hardware Options Available</h2>
            <p className="brand-lead mt-4">
              Trying to save without sacrificing quality? We've got your back. We offer low rates for leasing hardware
              with flexible 3- or 4-year plans that fit your needs.
            </p>
            <div className="mt-8 space-y-4">
              {LEASE_OPTIONS.map((option) => (
                <div key={option.title} className="brand-card border-l-4 border-l-brand-blue p-5">
                  <h3 className="text-lg font-bold text-brand-ink">{option.title}</h3>
                  <p className="mt-1 text-base leading-[1.5] text-brand-muted">{option.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm italic text-brand-muted">*3–4 year warranties also available for these options.</p>
            <Button asChild className={cn(ctaButton, "mt-6")}>
              <Link to="/contact">
                Contact Sales
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* New display */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Now available"
            title="The Complete POS Display That Redefines Customer Experience"
            description="The newest SellSync POS hardware brings scanning, signage and secure staff logins into one device."
          />
          <motion.div {...reveal} className="mx-auto mb-12 max-w-5xl">
            <img
              src="https://cdn-jgbln.nitrocdn.com/pGVUzxswVhZZvBNINwSqErPDBHkaqMDe/assets/images/optimized/rev-621b940/goftx.com/wp-content/uploads/2025/04/Biometric-Fingerprint-Scanner-1.png"
              alt="SellSync POS display with built-in scanner and fingerprint reader"
              loading="lazy"
              className="w-full object-contain"
            />
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DISPLAY_FEATURES.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.08 }}
                className="brand-card p-6"
              >
                <span className="brand-icon-tile">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-ink">{title}</h3>
                <p className="mt-2 text-base leading-[1.5] text-brand-muted">{text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild className={ctaButton}>
              <Link to="/demo">See How It Works</Link>
            </Button>
            <Button asChild className={outlineButton}>
              <Link to="/contact">Add To Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="border-y border-brand-line bg-brand-soft py-12 md:py-16">
        <div className="brand-container">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.08em] text-brand-muted">
            Our hardware partners
          </p>
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {PARTNERS.map((p) => (
              <div key={p.name} className="brand-card flex h-24 items-center justify-center p-6">
                <img src={p.src} alt={p.name} loading="lazy" className="max-h-12 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </SiteLayout>
  )
}
