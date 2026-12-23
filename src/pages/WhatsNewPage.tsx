import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Lightbulb, Megaphone, Rocket, Sparkles, Wrench, Zap, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { gradientCtaButton, reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/**
 * What's New: recent SellSync releases. Newest first. Add a `date` (e.g. "March 2026")
 * to show it on the update; entries without one show no date.
 */

type Kind = "New" | "Improved" | "Hardware"
type Update = {
  kind: Kind
  area: string
  title: string
  text: string
  points: string[]
  image: string
  imageAlt: string
  to: string
  date?: string
}

const UPDATES: Update[] = [
  {
    kind: "New",
    area: "Inventory",
    title: "AI Invoice Scanning & Receiving",
    text: "Upload a vendor invoice and SellSync's AI reads the items, quantities and costs, matches them to your products and waits for your approval.",
    points: ["Upload invoices as a photo or file", "Automatic matching to your catalog", "One-click approval into stock"],
    image: "/hardware/sellsync-pos-terminal-ai-invoice.webp",
    imageAlt: "SellSync AI invoice approval screen on a POS terminal",
    to: "/features/ai-invoice-scanning",
  },
  {
    kind: "New",
    area: "Marketing",
    title: "Email Marketing Workflows",
    text: "Automated email journeys that welcome new customers, thank them after a purchase and win back customers you haven't seen in a while.",
    points: ["Ready-made customer journeys", "Triggered by real customer activity", "Subscriber and open-rate tracking"],
    image: "/hardware/sellsync-pos-terminal-marketing.webp",
    imageAlt: "SellSync email workflows screen on a POS terminal",
    to: "/features/loyalty-rewards",
  },
  {
    kind: "Improved",
    area: "Checkout",
    title: "Faster Checkout with Product Shortcuts",
    text: "Put your best sellers one tap away. The checkout screen now shows product shortcuts next to the cart, so busy counters move even faster.",
    points: ["One-tap shortcuts for top items", "Cart and bill details side by side", "Quicker pay and cancel actions"],
    image: "/hardware/sellsync-pos-terminal-checkout.webp",
    imageAlt: "SellSync checkout screen with product shortcuts",
    to: "/features/payment-processing",
  },
  {
    kind: "Improved",
    area: "Dashboard",
    title: "Redesigned Sales Dashboard",
    text: "See sales, items sold, cost and profit at a glance, with every recent order and its status in one clean view.",
    points: ["Key numbers at the top", "Recent orders with payment status", "Filter by date range"],
    image: "/hardware/sellsync-pos-terminal-dashboard-front.webp",
    imageAlt: "SellSync sales dashboard on a POS terminal",
    to: "/features/sales-profit-analytics",
  },
  {
    kind: "New",
    area: "Reports",
    title: "Reports & Analytics Hub",
    text: "All your sales, profit and product reports in one place, with totals for any date range and easy exports for your accountant.",
    points: ["Sales and profit totals", "Product-level breakdowns", "Export for your records"],
    image: "/hardware/sellsync-pos-terminal-reports.webp",
    imageAlt: "SellSync reports screen on a POS terminal",
    to: "/features/automated-reports",
  },
  {
    kind: "New",
    area: "Multi-Store",
    title: "Locations Management",
    text: "Add and manage every store location from one account, with each location's details and codes kept in one list.",
    points: ["Add new locations in minutes", "Location codes and details", "Switch between stores easily"],
    image: "/hardware/sellsync-pos-terminal-locations.webp",
    imageAlt: "SellSync locations screen on a POS terminal",
    to: "/features/multi-store",
  },
  {
    kind: "Hardware",
    area: "Hardware",
    title: "SellSync Dual-Screen POS Terminal",
    text: "Our all-in-one terminal with a customer-facing display, so shoppers can follow their order and total as you ring it up.",
    points: ["Customer-facing second screen", "Sleek, space-saving stand", "Ready to run SellSync out of the box"],
    image: "/hardware/sellsync-pos-terminal-dashboard.webp",
    imageAlt: "SellSync dual-screen POS terminal",
    to: "/hardware",
  },
]

const FILTERS: { label: string; value: Kind | "All"; icon: LucideIcon }[] = [
  { label: "All updates", value: "All", icon: Megaphone },
  { label: "New features", value: "New", icon: Sparkles },
  { label: "Improvements", value: "Improved", icon: Zap },
  { label: "Hardware", value: "Hardware", icon: Wrench },
]

const KIND_STYLE: Record<Kind, string> = {
  New: "bg-brand-orange text-white",
  Improved: "bg-brand-blue text-white",
  Hardware: "bg-brand-navy text-white",
}

export default function WhatsNewPage() {
  const [filter, setFilter] = useState<Kind | "All">("All")
  const [featured, ...rest] = UPDATES
  const list = (filter === "All" ? rest : UPDATES.filter((u) => u.kind === filter))

  return (
    <SiteLayout
      title="What's New"
      description="The latest SellSync features, improvements and hardware: AI invoice scanning, email marketing workflows, faster checkout and more."
    >
      <PageHero
        breadcrumb="What's New"
        eyebrow="Product updates"
        title={
          <>
            What's New in <span className="text-brand-orange">SellSync.</span>
          </>
        }
        description="New features, improvements and hardware that make running your store easier. Every update is included in your plan and arrives automatically."
        showActions={false}
        image="https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&q=60&w=1600"
      />

      {/* Featured release */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <motion.article
            {...reveal}
            className="grid overflow-hidden rounded-[24px] border border-brand-line bg-white shadow-[0_24px_60px_-34px_rgba(7,28,53,0.45)] lg:grid-cols-2"
          >
            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-brand-navy p-8">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
              <img
                src={featured.image}
                alt={featured.imageAlt}
                width={1000}
                height={1000}
                className="relative w-full max-w-[460px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange/10 px-3 py-1 text-[13px] font-semibold text-brand-orange-dark">
                  <Rocket className="h-4 w-4" aria-hidden />
                  Latest release
                </span>
                <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wide", KIND_STYLE[featured.kind])}>{featured.kind}</span>
                {featured.date && <span className="text-[13px] text-brand-muted">{featured.date}</span>}
              </div>
              <h2 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-tight text-brand-navy md:text-[38px]">{featured.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-brand-muted md:text-[17px]">{featured.text}</p>
              <ul className="mt-5 space-y-2.5">
                {featured.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px] font-medium text-brand-ink">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-sky" />
                    {p}
                  </li>
                ))}
              </ul>
              <Button asChild className={cn(gradientCtaButton, "mt-8 h-12 self-start px-6 text-base")}>
                <Link to={featured.to}>
                  Explore this feature
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.article>
        </div>
      </section>

      {/* All updates */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Release notes"
            title="Recent Updates"
            description="A look at what we've added and improved recently across SellSync software and hardware."
            className="mb-8 md:mb-10"
          />

          <div role="group" aria-label="Filter updates" className="no-scrollbar -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:justify-center sm:px-0">
            {FILTERS.map(({ label, value, icon: Icon }) => {
              const selected = filter === value
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(value)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                    selected ? "border-brand-navy bg-brand-navy text-white" : "border-brand-line bg-white text-brand-ink hover:border-brand-blue hover:text-brand-blue",
                  )}
                >
                  <Icon className={cn("h-4 w-4", selected ? "text-brand-sky" : "text-brand-blue")} aria-hidden />
                  {label}
                </button>
              )
            })}
          </div>

          <ol className="relative mx-auto max-w-5xl space-y-8 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-0.5 before:bg-brand-line md:before:left-1/2">
            <AnimatePresence initial={false}>
              {list.map((u, i) => (
                <motion.li
                  key={u.title}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn("relative pl-14 md:w-1/2 md:pl-0", i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12")}
                >
                  <span
                    className={cn(
                      "absolute left-2 top-6 h-6 w-6 rounded-full border-4 border-white shadow ring-2 ring-brand-line",
                      u.kind === "New" ? "bg-brand-orange" : u.kind === "Improved" ? "bg-brand-blue" : "bg-brand-navy",
                      i % 2 === 0 ? "md:left-auto md:-right-3" : "md:-left-3",
                    )}
                  />
                  <article className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_14px_34px_-24px_rgba(7,28,53,0.45)]">
                    <div className="flex h-44 items-center justify-center bg-[linear-gradient(180deg,#F5F8FC,#FFFFFF)] p-4">
                      <img src={u.image} alt={u.imageAlt} loading="lazy" className="max-h-full max-w-[75%] object-contain" />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wide", KIND_STYLE[u.kind])}>{u.kind}</span>
                        <span className="text-[13px] font-semibold text-brand-muted">{u.area}</span>
                        {u.date && <span className="text-[13px] text-brand-muted">· {u.date}</span>}
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-brand-navy">{u.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{u.text}</p>
                      <ul className="mt-4 space-y-1.5">
                        {u.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-[14px] text-brand-ink">
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <Link to={u.to} className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue hover:text-brand-navy">
                        Learn more
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </div>
      </section>

      {/* Feedback */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <motion.div
            {...reveal}
            className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[24px] bg-brand-navy p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
            <div className="relative flex items-start gap-5">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-orange text-white sm:flex">
                <Lightbulb className="h-7 w-7" aria-hidden />
              </span>
              <div>
                <h2 className="text-2xl font-bold md:text-[32px]">Have an idea for SellSync?</h2>
                <p className="mt-2 max-w-xl text-base text-white/75 md:text-lg">
                  Many of our updates start with a suggestion from a store owner. Tell us what would make your day easier.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="relative inline-flex h-12 shrink-0 items-center gap-2 rounded-[10px] bg-white px-6 text-base font-semibold text-brand-navy transition-colors hover:bg-brand-soft"
            >
              Share Your Idea
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  )
}
