import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  Headset,
  Monitor,
  ScanLine,
  Sparkles,
  Store,
  Zap,
} from "lucide-react"
import { SectionHeader } from "@/components/site/section-header"
import { reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Software & Hardware Solutions                                       */
/* ------------------------------------------------------------------ */

const SOFTWARE_POINTS = [
  "Fast checkout with barcode scanning, shortcuts and split payments",
  "Live inventory that updates with every sale, return and delivery",
  "AI invoice scanning that adds vendor invoices to your stock",
  "Sales, profit and staff reports for one store or every location",
]

const HARDWARE_POINTS = [
  "Dual-screen touchscreen terminal with a customer-facing display",
  "Thermal receipt and label printers that are ready to print",
  "Cordless barcode scanners and document scanners for vendor invoices",
  "Cash drawers that open automatically from the receipt printer",
]

/** Browser window showing the real admin dashboard, with the seller checkout on a tablet in front. */
function SoftwareMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-[14%] pr-[6%]">
      <div className="overflow-hidden rounded-xl border border-brand-line bg-white shadow-[0_24px_50px_-20px_rgba(7,28,53,0.45)]">
        <div className="flex items-center gap-1.5 border-b border-brand-divider bg-brand-soft px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[10px] text-brand-muted">
            SellSync Admin · Dashboard
          </span>
        </div>
        <img
          src="/dashboard/sellsync-admin-sales-dashboard.webp"
          alt="SellSync admin dashboard showing sales overview, sales trend and recent orders"
          width={1903}
          height={1079}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>

      {/* Tablet with the seller checkout */}
      <div className="absolute bottom-0 right-0 w-[52%] rounded-[14px] bg-[#0A0E15] p-[6px] shadow-[0_24px_40px_-14px_rgba(7,28,53,0.6)] ring-1 ring-white/10">
        <img
          src="/dashboard/sellsync-seller-checkout-cart.webp"
          alt="SellSync seller checkout screen with cart items and bill details"
          width={1917}
          height={1079}
          loading="lazy"
          className="block h-auto w-full rounded-[9px]"
        />
      </div>
    </div>
  )
}

/** Real terminal photo with the checkout on screen, plus the receipt printer and scanner. */
function HardwareMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute inset-x-[8%] bottom-[6%] top-[18%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(21,159,210,0.2),transparent)]" />
      <img
        src="/hardware/sellsync-pos-terminal-checkout.webp"
        alt="SellSync dual-screen POS terminal running the seller checkout"
        width={1000}
        height={1000}
        loading="lazy"
        className="relative mx-auto w-[86%] drop-shadow-[0_24px_30px_rgba(7,28,53,0.35)]"
      />
      <img
        src="/hardware/thermal-receipt-printer-cutout.webp"
        alt="SellSync thermal receipt printer"
        width={690}
        height={460}
        loading="lazy"
        className="absolute bottom-[4%] left-0 w-[34%] drop-shadow-[0_16px_20px_rgba(7,28,53,0.35)]"
      />
      <img
        src="/hardware/wireless-barcode-scanner-cutout.webp"
        alt="SellSync wireless barcode scanner"
        width={900}
        height={600}
        loading="lazy"
        className="absolute bottom-[2%] right-0 w-[32%] drop-shadow-[0_16px_20px_rgba(7,28,53,0.35)]"
      />
    </div>
  )
}

function SolutionCard({
  icon: Icon,
  label,
  title,
  text,
  points,
  cta,
  to,
  visual,
  className,
}: {
  icon: typeof Monitor
  label: string
  title: string
  text: string
  points: string[]
  cta: string
  to: string
  visual: React.ReactNode
  className?: string
}) {
  return (
    <motion.article
      {...reveal}
      className={cn("brand-card flex flex-col overflow-hidden shadow-[0_10px_30px_-18px_rgba(7,28,53,0.35)]", className)}
    >
      <div className="bg-[linear-gradient(180deg,#F5F8FC_0%,#FFFFFF_100%)] px-5 pb-2 pt-8 sm:px-8">{visual}</div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-brand-blue">
          <Icon className="h-4 w-4" aria-hidden />
          {label}
        </span>
        <h3 className="mt-3 text-2xl font-bold leading-tight text-brand-navy md:text-[28px]">{title}</h3>
        <p className="mt-3 text-base leading-relaxed text-brand-muted">{text}</p>
        <ul className="mt-5 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[15px] text-brand-ink">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-sky/15 text-brand-sky">
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Link
          to={to}
          className="mt-7 inline-flex items-center gap-2 self-start text-base font-semibold text-brand-blue hover:text-brand-navy"
        >
          {cta}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </motion.article>
  )
}

const TOGETHER = [
  {
    icon: Zap,
    title: "Ready on day one",
    text: "Hardware arrives ready to plug in and connect to your SellSync account.",
  },
  {
    icon: Store,
    title: "One system, every counter",
    text: "Every terminal, scanner and back-office screen shares the same live data.",
  },
  {
    icon: Headset,
    title: "One team to call",
    text: "Software or hardware, a single SellSync support team helps you fix it.",
  },
]

export function SoftwareHardwareSection({ className }: { className?: string }) {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-title"
      className={cn("brand-section scroll-mt-20 bg-brand-soft", className)}
    >
      <div className="brand-container">
        <SectionHeader
          eyebrow="Software & Hardware Solutions"
          title={
            <span id="solutions-title">
              One Platform. <span className="text-brand-blue">Everything Your Store Needs.</span>
            </span>
          }
          description="SellSync brings cloud POS software and retail-ready hardware together in one complete system, so your checkout, stock room and back office always work from the same numbers."
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <SolutionCard
            icon={Monitor}
            label="POS Software"
            title="Run your whole store from one dashboard"
            text="Ring up sales at the counter, track every item on the shelf and see how each store is performing, from any device, anywhere."
            points={SOFTWARE_POINTS}
            cta="Explore software features"
            to="/features"
            visual={<SoftwareMockup />}
          />
          <SolutionCard
            icon={ScanLine}
            label="POS Hardware"
            title="Retail hardware built to keep lines moving"
            text="Choose from terminals, printers, scanners and cash drawers selected for SellSync, so everything works together from the first sale."
            points={HARDWARE_POINTS}
            cta="Browse POS hardware"
            to="/hardware"
            visual={<HardwareMockup />}
          />
        </div>

        <motion.div
          {...reveal}
          className="mt-8 grid gap-6 rounded-2xl bg-brand-navy p-6 text-white sm:p-8 md:grid-cols-3 lg:mt-10"
        >
          {TOGETHER.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-white/75">{text}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Reasons why customers choose SellSync                               */
/* ------------------------------------------------------------------ */

const REASONS = [
  {
    icon: Zap,
    title: "Faster checkout, shorter lines",
    text: "Scan, search or tap a shortcut to ring up items in seconds, then take card, cash or split payments on the same screen.",
  },
  {
    icon: Boxes,
    title: "Inventory that updates itself",
    text: "Every sale, return and received order updates your stock in real time, so you always know what is on the shelf.",
  },
  {
    icon: Sparkles,
    title: "AI that removes the paperwork",
    text: "Upload a vendor invoice and SellSync reads the items, quantities and costs for you to review and approve.",
  },
  {
    icon: BarChart3,
    title: "Clear numbers, every day",
    text: "Sales, profit and best sellers are waiting in your dashboard, for one store or all of them together.",
  },
  {
    icon: Store,
    title: "Built for your kind of store",
    text: "Made for liquor, convenience, grocery and specialty retailers, with the workflows those stores use every day.",
  },
  {
    icon: Headset,
    title: "Real people when you need them",
    text: "Our team sets up your system, trains your staff and stays with you long after your first sale.",
  },
]

/** Terminal with the real admin dashboard, and the real seller checkout on a tablet in front. */
function ReasonsMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-[10%]">
      <div className="absolute inset-x-[6%] bottom-[10%] top-[14%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(7,88,199,0.18),transparent)]" />
      <img
        src="/hardware/sellsync-pos-terminal-dashboard.webp"
        alt="SellSync POS terminal showing the admin sales dashboard"
        width={1000}
        height={1000}
        loading="lazy"
        className="relative mx-auto w-[92%] drop-shadow-[0_24px_30px_rgba(7,28,53,0.35)]"
      />
      <div className="absolute bottom-0 left-0 w-[50%] rounded-[14px] bg-[#0A0E15] p-[6px] shadow-[0_24px_40px_-14px_rgba(7,28,53,0.6)] ring-1 ring-white/10">
        <img
          src="/dashboard/sellsync-seller-checkout-shortcuts.webp"
          alt="SellSync seller checkout with product shortcuts and the Pay button"
          width={1919}
          height={1079}
          loading="lazy"
          className="block h-auto w-full rounded-[9px]"
        />
      </div>
    </div>
  )
}

export function ReasonsSection({ className }: { className?: string }) {
  return (
    <section
      id="why-choose"
      aria-labelledby="reasons-title"
      className={cn("brand-section scroll-mt-20 bg-white", className)}
    >
      <div className="brand-container">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <motion.div {...reveal} className="order-2 lg:order-1">
            <ReasonsMockup />
          </motion.div>

          <div className="order-1 lg:order-2">
            <SectionHeader
              className="mb-8 text-left md:mb-10"
              eyebrow="Why SellSync"
              title={
                <span id="reasons-title">
                  Reasons Retailers <span className="text-brand-blue">Choose SellSync</span>
                </span>
              }
              description="SellSync is more than a cash register. It is the system that runs your store, from the first scan at the counter to the reports you check at the end of the day."
            />

            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {REASONS.map(({ icon: Icon, title, text }) => (
                <motion.li key={title} {...reveal} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold leading-snug text-brand-navy">{title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-brand-muted">{text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
