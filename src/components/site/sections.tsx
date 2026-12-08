import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Users,
  Shield,
  ShieldCheck,
  CreditCard,
  FileText,
  Calendar,
  CheckCircle,
  CheckCircle2,
  TrendingUp,
  Monitor,
  Minus,
  Plus,
  Cloud,
  Store,
  Package,
  BarChart3,
  Rocket,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Gallery4, type Gallery4Item } from "@/components/ui/gallery4"
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects"
import { FAQSection } from "@/components/ui/faqsection"
import { SectionHeader } from "@/components/site/section-header"
import { ctaButton, reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/**
 * Sections shared by the landing page and the individual menu pages
 * (Products, Features, Hardware, Industries, Pricing, Contact).
 */

/* ----------------------------- Capability strip ----------------------------- */

export function CapabilityStrip() {
  return (
    <section aria-label="Core capabilities" className="border-b border-brand-line bg-white">
      <div className="brand-container grid grid-cols-2 gap-x-4 gap-y-5 py-6 sm:gap-y-6 sm:py-8 lg:grid-cols-3 xl:grid-cols-6 xl:gap-y-0">
        {[
          { icon: Cloud, title: "Cloud-Based POS", text: "Access from anywhere" },
          { icon: Package, title: "Smart Inventory", text: "Track, order & stay stocked" },
          { icon: Users, title: "Customer Loyalty", text: "Rewards & promotions" },
          { icon: BarChart3, title: "Real-Time Reporting", text: "Sales, profit & performance" },
          { icon: Store, title: "Multi-Store", text: "Run one or many locations" },
          { icon: CreditCard, title: "Integrated Payments", text: "Fast, secure & reliable" },
        ].map(({ icon: Icon, title, text }, i) => (
          <div
            key={title}
            className={cn("flex items-center gap-3 xl:px-4", i > 0 && "xl:border-l xl:border-brand-line", i === 0 && "xl:pl-0")}
          >
            <Icon className="h-6 w-6 shrink-0 text-brand-blue sm:h-8 sm:w-8" strokeWidth={1.75} />
            <div>
              <p className="text-sm font-semibold leading-tight text-brand-ink sm:text-[15px]">{title}</p>
              <p className="mt-0.5 text-xs leading-snug text-brand-muted sm:text-sm">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------- Features gallery ----------------------------- */

export const FEATURE_ITEMS: Gallery4Item[] = [
{
  id: "fast-checkout",
  title: "Fast & Easy Checkout",
  description: "Lightning-fast billing with barcode scanning, item search, and customizable hotkeys.",
  href: "#",
  image:
    "https://images.unsplash.com/photo-1726661025462-b0ddd7a363a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RmFzdCUyMCUyNiUyMEVhc3klMjBDaGVja291dHxlbnwwfHwwfHx8MA%3D%3D",
},
{
  id: "inventory-sync",
  title: "Real-Time Inventory Sync",
  description: "Track stock across all locations with auto-adjustments and low-stock alerts.",
  href: "#",
  image:
    "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxzZWFyY2h8OHx8SW52ZW50b3J5fGVufDB8fDB8fHww",
},
{
  id: "hardware-integration",
  title: "Complete Hardware Integration",
  description:
    "Works flawlessly with SellSync's POS terminal, barcode scanners, receipt printers, and cash drawers.",
  href: "#",
  image:
    "https://images.unsplash.com/photo-1748932123709-7a340870408c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q29tcGxldGUlMjBIYXJkd2FyZSUyMEludGVncmF0aW9ufGVufDB8fDB8fHww",
},
{
  id: "cloud-secure",
  title: "Cloud-Based & Secure",
  description: "Your data is backed up automatically and accessible from any device.",
  href: "#",
  image:
    "https://images.unsplash.com/photo-1667372283496-893f0b1e7c16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdWQlMjBzZWN1cml0eXxlbnwwfHwwfHx8MA%3D%3D",
},
{
  id: "customer-loyalty",
  title: "Customer & Loyalty Management",
  description: "Built-in CRM, purchase history, loyalty points, and promotions.",
  href: "#",
  image:
    "https://media.istockphoto.com/id/1050280678/photo/close-up-two-businessman-hand-shake-together-for-agreement-successful-on-blur-group-of.webp?a=1&b=1&s=612x612&w=0&k=20&c=MnSxvI8YzWv-Zdki3sV2o_fLuZp6I5ybHSjaILWJwv4=",
},
{
  id: "multi-store",
  title: "Multi-Store Management",
  description:
    "Centralized control panel for pricing, stock transfer, staff roles, and reports across multiple outlets.",
  href: "#",
  image:
    "https://images.unsplash.com/photo-1688561809321-e51e8a4d6651?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3RvcmUlMjBNYW5hZ2VtZW50fGVufDB8fDB8fHww",
},
{
  id: "reporting-analytics",
  title: "Advanced Reporting & Analytics",
  description:
    "Sales trends, top-selling products, staff performance, profits, taxes, and more—updated in real time.",
  href: "#",
  image:
    "https://plus.unsplash.com/premium_photo-1681487769650-a0c3fbaed85a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z3JhcGhzfGVufDB8fDB8fHww",
},
{
  id: "staff-permissions",
  title: "Staff Permissions & Access Control",
  description: "Assign roles, prevent unauthorized actions, and track staff activities.",
  href: "#",
  image:
    "https://plus.unsplash.com/premium_photo-1682145887988-7a3712b88510?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U3RhZmYlMjBQZXJtaXNzaW9ucyUyMCUyNiUyMEFjY2VzcyUyMENvbnRyb2x8ZW58MHx8MHx8fDA%3D",
},
]

export function FeaturesGallery({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <Gallery4
      title="Powerful Features for Modern Retail"
      description="Everything you need to sell faster, stay stocked and understand your business, in one platform."
      items={FEATURE_ITEMS}
      showHeader={showHeader}
    />
  )
}

/* ----------------------------- Hardware kit ----------------------------- */

export function HardwareKitSection() {
  return (
    <section id="hardware" className="brand-section scroll-mt-20 bg-white">
      <div className="brand-container">
        <SectionHeader
          eyebrow="Hardware kit"
          title="Retail-Ready Hardware That Works Seamlessly with Our Software"
          description="SellSync provides a complete POS hardware package that works right out of the box."
        />

        <div className="brand-rail sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Touchscreen POS Terminal",
              description:
                "15-inch high-performance touchscreen display with intuitive interface for fast operations and seamless customer checkout experience.",
              image:
                "https://plus.unsplash.com/premium_photo-1733317218148-064ba712d7d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D",
            },
            {
              title: "Barcode Scanner",
              description:
                "Wireless 2D barcode scanner with instant scanning capability, supporting QR codes, UPC, and EAN barcodes for quick and accurate item identification.",
              image:
                "https://images.unsplash.com/photo-1726255294277-57c46883bd94?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFyY29kZSUyMHNjYW5uZXJ8ZW58MHx8MHx8fDA%3D",
            },
            {
              title: "Thermal Receipt Printer",
              description:
                "80mm thermal receipt printer with automatic paper cutting, fast printing speeds up to 250mm/sec, and reliable performance for busy retail environments.",
              image:
                "https://plus.unsplash.com/premium_photo-1682145489846-081721a9b272?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8VGhlcm1hbCUyMFJlY2VpcHQlMjBQcmludGVyfGVufDB8fDB8fHww",
            },
            {
              title: "Cash Drawer",
              description:
                "Secure cash drawer with programmable open/close functionality, multiple compartments for organized cash management, and durable construction.",
              image:
                "https://plus.unsplash.com/premium_photo-1664191866089-9a1707d524dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q2FzaCUyMERyYXdlcnxlbnwwfHwwfHx8MA%3D%3D",
            },
            {
              title: "Customer-Facing Display (Optional)",
              description:
                "15-inch secondary display for customer-facing transactions, showing itemized receipts, promotional messages, and enhancing the checkout experience.",
              image:
                "https://images.unsplash.com/photo-1711632308710-f2e5bf722778?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y3VzdG9tZXItRmFjaW5nJTIwRGlzcGxheXxlbnwwfHwwfHx8MA%3D%3D",
            },
            {
              title: "Payment Terminal",
              description:
                "EMV-compliant card reader supporting chip cards, contactless payments (Apple Pay, Google Pay), and traditional magnetic stripe cards for secure transactions.",
              image:
                "https://plus.unsplash.com/premium_photo-1681748777324-615769d0270e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGF5bWVudCUyMFRlcm1pbmFsfGVufDB8fDB8fHww",
            },
          ].map((item, index) => (
            <motion.article
              key={item.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: (index % 3) * 0.08 }}
              className="brand-card group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_-12px_rgba(7,28,53,0.25)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-soft">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-brand-ink">{item.title}</h3>
                <p className="mt-2 text-base leading-[1.5] text-brand-muted">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center text-sm text-brand-muted">
          <p>Perfectly optimized for grocery stores, convenience stores, salons, boutiques, liquor stores, and more.</p>
          <p className="mt-1">Also supports third-party hardware (select models).</p>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------- Why choose ----------------------------- */

export function WhyChooseSection({ className }: { className?: string }) {
  return (
    <section id="why-choose" className={cn("brand-section scroll-mt-20 bg-white", className)}>
      <div className="brand-container">
        <SectionHeader
          eyebrow="Why choose us"
          title="Why Retailers Across the USA Choose SellSync"
          description="Discover the features that make SellSync the preferred choice for retailers nationwide."
        />
        <FeaturesSectionWithHoverEffects />
      </div>
    </section>
  )
}

/* ----------------------------- Demo request (3 steps) ----------------------------- */

const DEMO_FEATURES = [
  "Customized Panels",
  "Shift Reconciliation",
  "Track Inventory",
  "Core Reports",
  "Core Discounts",
  "Accept Credit Cards",
  "Multi Store Support",
  "Manufacturer Discounts",
  "Website template",
]

export function DemoRequestSection() {
  const [demoStep, setDemoStep] = useState(1)
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, boolean>>(
    Object.fromEntries(DEMO_FEATURES.map((f) => [f, false])),
  )
  const [checkoutStations, setCheckoutStations] = useState(1)
  const [addFtxUplift, setAddFtxUplift] = useState(false)

  // Created on first use so pages without this interaction don't download the sound.
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const toggleFeature = (feature: string) => {
    if (!audioRef.current) {
      audioRef.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3")
    }
    audioRef.current.currentTime = 0
    audioRef.current.volume = 0.5
    audioRef.current.play().catch((e) => console.error("Audio play failed", e))

    setSelectedFeatures((prev) => ({
      ...prev,
      [feature]: !prev[feature],
    }))
  }

  return (
    <section id="contact" className="brand-section scroll-mt-20 bg-white">
      <div className="brand-container grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left Content */}
        <motion.div {...reveal} className="lg:sticky lg:top-28">
          <span className="brand-eyebrow">Schedule your demo</span>
          <h2 className="brand-h2 mt-4">Experience SellSync in Action</h2>
          <p className="brand-lead mt-4 max-w-lg">
            Discover how SellSync can transform your retail operations. Our expert team will walk you through the
            platform and show you how to streamline billing, inventory management, and grow your revenue.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { icon: Calendar, label: "Live Product Walkthrough" },
              { icon: Users, label: "Personalized Consultation" },
              { icon: TrendingUp, label: "Feature Comparison" },
              { icon: Shield, label: "Security & Compliance" },
              { icon: CreditCard, label: "Payment Setup Guide" },
              { icon: FileText, label: "Custom ROI Analysis" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-[10px] border border-brand-line bg-white p-3">
                <Icon className="h-5 w-5 shrink-0 text-brand-blue" />
                <span className="text-[15px] font-medium text-brand-ink">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-brand-muted">
            <div className="flex shrink-0 -space-x-3">
              {[
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces",
                "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=faces",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  style={{ zIndex: 4 - i }}
                />
              ))}
            </div>
            <span>Join 500+ retail partners already using SellSync</span>
          </div>
        </motion.div>

        {/* Right: 3-step demo builder */}
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
          <div className="rounded-[14px] border border-brand-line bg-white p-5 shadow-[0_24px_48px_-24px_rgba(7,28,53,0.25)] sm:p-6 md:p-8">
            {/* Step indicator */}
            <ol className="mb-8 flex items-center gap-2" aria-label="Demo request progress">
              {["Features", "Setup", "Details"].map((label, i) => {
                const step = i + 1
                const done = demoStep > step
                const current = demoStep === step
                return (
                  <li key={label} className="flex flex-1 items-center gap-2">
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        done && "bg-brand-blue text-white",
                        current && "bg-brand-navy text-white",
                        !done && !current && "bg-brand-soft text-brand-muted ring-1 ring-brand-line",
                      )}
                      aria-current={current ? "step" : undefined}
                    >
                      {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : step}
                    </span>
                    <span className={cn("text-sm font-semibold", current ? "text-brand-ink" : "hidden text-brand-muted sm:inline")}>
                      {label}
                    </span>
                    {step < 3 && <span className="h-px flex-1 bg-brand-line" />}
                  </li>
                )
              })}
            </ol>

            {demoStep === 1 ? (
              <div>
                <h3 className="text-xl font-bold text-brand-ink md:text-2xl">Choose Your Features</h3>
                <p className="mt-1 text-sm text-brand-muted">Select what matters most to your store.</p>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {DEMO_FEATURES.map((feature) => {
                    const on = selectedFeatures[feature]
                    return (
                      <button
                        key={feature}
                        type="button"
                        role="switch"
                        aria-checked={on}
                        onClick={() => toggleFeature(feature)}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-[10px] border px-4 py-3 text-left transition-colors",
                          on
                            ? "border-brand-blue bg-brand-blue/5"
                            : "border-brand-line bg-white hover:border-brand-blue/40",
                        )}
                      >
                        <span className="text-[15px] font-medium text-brand-ink">{feature}</span>
                        <span
                          className={cn(
                            "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200",
                            on ? "bg-brand-blue" : "bg-[#C5D2E0]",
                          )}
                        >
                          <span
                            className={cn(
                              "absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200",
                              on ? "translate-x-6" : "translate-x-1",
                            )}
                          />
                        </span>
                      </button>
                    )
                  })}
                </div>
                <Button onClick={() => setDemoStep(2)} className={cn(ctaButton, "mt-8 w-full sm:w-auto")}>
                  Continue to Setup
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            ) : demoStep === 2 ? (
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-brand-ink md:text-2xl">Store Configuration</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDemoStep(1)}
                    className="text-brand-blue hover:bg-brand-blue/5 hover:text-brand-blue"
                  >
                    <ArrowLeft className="mr-1 h-4 w-4" /> Back
                  </Button>
                </div>

                <div className="mt-6 space-y-6">
                  {/* Checkout Stations */}
                  <div>
                    <label htmlFor="stations" className="flex items-center gap-2 text-base font-semibold text-brand-ink">
                      <Monitor className="h-5 w-5 text-brand-blue" />
                      Number of Checkout Stations
                    </label>
                    <div className="mt-3 flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setCheckoutStations(Math.max(1, checkoutStations - 1))}
                        className="h-11 w-11 rounded-[10px] border-brand-line hover:border-brand-blue hover:bg-white hover:text-brand-blue"
                      >
                        <Minus className="h-4 w-4" />
                        <span className="sr-only">Decrease</span>
                      </Button>
                      <Input
                        id="stations"
                        type="number"
                        value={checkoutStations}
                        onChange={(e) => setCheckoutStations(parseInt(e.target.value) || 1)}
                        className="h-11 w-20 rounded-[10px] border-brand-line text-center text-lg font-bold"
                        min="1"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setCheckoutStations(checkoutStations + 1)}
                        className="h-11 w-11 rounded-[10px] border-brand-line hover:border-brand-blue hover:bg-white hover:text-brand-blue"
                      >
                        <Plus className="h-4 w-4" />
                        <span className="sr-only">Increase</span>
                      </Button>
                    </div>
                  </div>

                  {/* FTx Uplift */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={addFtxUplift}
                    onClick={() => setAddFtxUplift(!addFtxUplift)}
                    className={cn(
                      "w-full rounded-xl border-2 p-5 text-left transition-colors",
                      addFtxUplift ? "border-brand-blue bg-brand-blue/5" : "border-brand-line hover:border-brand-blue/40",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-bold text-brand-ink">
                            Automated Upselling Ad & Script (FTx Uplift)
                          </span>
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                            Recommended
                          </span>
                        </div>
                        <p className="text-sm leading-[1.5] text-brand-muted">
                          Maximize your revenue with our intelligent upselling engine. FTx Uplift automatically
                          suggests relevant add-ons and promotions to your staff during checkout, ensuring you never
                          miss a sale opportunity.
                        </p>
                      </div>
                      <span
                        className={cn(
                          "relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors duration-200",
                          addFtxUplift ? "bg-brand-blue" : "bg-[#C5D2E0]",
                        )}
                      >
                        <span
                          className={cn(
                            "absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200",
                            addFtxUplift ? "translate-x-6" : "translate-x-1",
                          )}
                        />
                      </span>
                    </div>
                  </button>
                </div>

                <Button onClick={() => setDemoStep(3)} className={cn(ctaButton, "mt-8 w-full sm:w-auto")}>
                  Continue to Details
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-brand-ink md:text-2xl">Book Your Free Demo</h3>
                    <p className="mt-1 text-sm text-brand-muted">
                      Takes just 15 minutes. Our team will be in touch within 2 hours.
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDemoStep(2)}
                    className="text-brand-blue hover:bg-brand-blue/5 hover:text-brand-blue"
                  >
                    <ArrowLeft className="mr-1 h-4 w-4" /> Back
                  </Button>
                </div>

                <form className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="full-name" className="text-sm font-semibold text-brand-ink">Full Name</label>
                      <Input id="full-name" placeholder="John Doe" className="h-11 rounded-[10px] border-brand-line text-base" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="store-name" className="text-sm font-semibold text-brand-ink">Store Name</label>
                      <Input id="store-name" placeholder="Your Store Name" className="h-11 rounded-[10px] border-brand-line text-base" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-brand-ink">Business Email</label>
                    <Input id="email" type="email" placeholder="you@company.com" className="h-11 rounded-[10px] border-brand-line text-base" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-brand-ink">Phone Number</label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="h-11 rounded-[10px] border-brand-line text-base" />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="store-type" className="text-sm font-semibold text-brand-ink">Store Type</label>
                      <Select>
                        <SelectTrigger id="store-type" className="h-11 rounded-[10px] border-brand-line text-base">
                          <SelectValue placeholder="Select store type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="grocery">Grocery & Supermarket</SelectItem>
                          <SelectItem value="convenience">Convenience Store</SelectItem>
                          <SelectItem value="clothing">Clothing & Fashion</SelectItem>
                          <SelectItem value="electronics">Electronics</SelectItem>
                          <SelectItem value="liquor">Liquor & Tobacco</SelectItem>
                          <SelectItem value="beauty">Beauty & Cosmetics</SelectItem>
                          <SelectItem value="pet">Pet Store</SelectItem>
                          <SelectItem value="pharmacy">Pharmacy</SelectItem>
                          <SelectItem value="specialty">Specialty Retail</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="locations" className="text-sm font-semibold text-brand-ink">Number of Locations</label>
                      <Input
                        id="locations"
                        type="number"
                        min="1"
                        placeholder="e.g., 1"
                        className="h-11 rounded-[10px] border-brand-line text-base"
                      />
                    </div>
                  </div>

                  <Button type="submit" className={cn(ctaButton, "w-full")}>
                    Schedule My Demo
                    <ArrowRight className="h-5 w-5" />
                  </Button>

                  <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-1 text-xs text-brand-muted">
                    {["No credit card required", "15 minute session", "Expert consultation"].map((t) => (
                      <span key={t} className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue" /> {t}
                      </span>
                    ))}
                  </p>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ----------------------------- FAQ ----------------------------- */

export function HomeFAQ() {
  return (
    <FAQSection
      title="Frequently Asked Questions"
      subtitle="Product & account help"
      description="Get instant answers to the most common questions about SellSync POS system, setup, and support."
      buttonLabel="Browse All FAQs"
      buttonHref="/faq"
      faqsLeft={[
        {
          question: "Does SellSync work with existing POS hardware?",
          answer:
            "Yes, SellSync supports many third-party barcode scanners, printers, and cash drawers. Our system is designed to integrate seamlessly with your existing retail equipment.",
        },
        {
          question: "Can I manage multiple stores?",
          answer:
            "Absolutely. SellSync offers centralized management for multi-location businesses with real-time inventory sync, unified reporting, and location-specific configurations.",
        },
        {
          question: "Is my data safe?",
          answer:
            "All data is encrypted and backed up using enterprise-grade cloud security. We comply with PCI DSS standards and use bank-level encryption for all transactions.",
        },
        {
          question: "How long does setup take?",
          answer:
            "Most stores are up and running within 2-4 hours. Our onboarding team provides hands-on training and can migrate your existing data if needed.",
        },
      ]}
      faqsRight={[
        {
          question: "Do you provide onboarding and support?",
          answer:
            "Yes, our support team helps you with installation, training, and migration. We offer 24/7 technical support and dedicated account managers for enterprise clients.",
        },
        {
          question: "Can I customize the interface?",
          answer:
            "Yes, SellSync offers extensive customization options including custom receipts, branding, menu layouts, and user permissions to match your store's workflow.",
        },
        {
          question: "What payment methods do you support?",
          answer:
            "We support all major credit cards, debit cards, mobile payments (Apple Pay, Google Pay), contactless payments, and traditional cash transactions.",
        },
        {
          question: "Is there a mobile app?",
          answer:
            "Yes, our mobile app allows you to manage your store remotely, view real-time sales data, process refunds, and receive inventory alerts from anywhere.",
        },
      ]}
    />
  )
}

/* ----------------------------- Final CTA ----------------------------- */

export function FinalCTA({ className }: { className?: string }) {
  return (
    <section className={cn("brand-section bg-white", className)}>
      <div className="brand-container">
        <motion.div
          {...reveal}
          className="grid overflow-hidden rounded-[14px] border border-brand-line bg-white lg:grid-cols-[1.25fr_1fr_1.25fr]"
        >
          {/* Value */}
          <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-start">
            <span className="brand-icon-tile h-14 w-14">
              <TrendingUp className="h-7 w-7" />
            </span>
            <div>
              <h2 className="text-2xl font-bold leading-tight text-brand-ink">
                Drive More Sales, <span className="text-brand-orange-dark">Gain More Control</span>
              </h2>
              <ul className="mt-4 space-y-2">
                {[
                  "Increase in-store & online sales",
                  "Reduce inventory costs",
                  "Improve customer retention",
                  "Make data-driven decisions",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-[15px] text-brand-ink">
                    <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Trust */}
          <div className="flex items-center gap-4 border-t border-brand-line p-8 lg:border-l lg:border-t-0">
            <ShieldCheck className="h-14 w-14 shrink-0 text-brand-blue" strokeWidth={1.5} />
            <div>
              <p className="text-xl font-bold leading-tight text-brand-ink">Trusted by Retailers Nationwide</p>
              <p className="mt-2 text-[15px] text-brand-muted">500+ retail partners · 1,000+ stores served</p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col justify-center gap-4 bg-[#EAF4FB] p-8">
            <div className="flex items-start gap-3">
              <Rocket className="mt-1 h-7 w-7 shrink-0 text-brand-blue" />
              <div>
                <p className="text-xl font-bold text-brand-navy">Ready to Grow Your Business?</p>
                <p className="mt-1 text-[15px] leading-[1.5] text-brand-muted">
                  See how SellSync can simplify your operations and help you sell more, in-store and online.
                </p>
              </div>
            </div>
            <Button asChild className={cn(ctaButton, "w-full sm:w-auto sm:self-start")}>
              <Link to="/demo">
                <Calendar className="h-5 w-5" />
                Book a Free Demo
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
