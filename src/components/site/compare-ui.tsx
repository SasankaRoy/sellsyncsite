import { motion } from "framer-motion"
import { Check, Info, Minus, X } from "lucide-react"
import { SectionHeader } from "@/components/site/section-header"
import { reveal } from "@/components/site/brand"
import { COMPARE_REVIEWED, type CompareCell } from "@/components/site/compare-data"
import { cn } from "@/lib/utils"

const STATUS_LABEL = { yes: "Yes", partial: "Limited or varies", no: "No" } as const

/** Icon + short text for one competitor comparison cell. */
export function StatusCell({ cell, brand, compact }: { cell: CompareCell; brand?: boolean; compact?: boolean }) {
  const Icon = cell.status === "yes" ? Check : cell.status === "partial" ? Minus : X
  return (
    <span className={cn("flex items-start gap-2.5", compact && "flex-col items-center gap-1.5 text-center")}>
      <span
        className={cn(
          "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
          cell.status === "yes" && (brand ? "bg-brand-orange text-white" : "bg-brand-blue/10 text-brand-blue"),
          cell.status === "partial" && "bg-amber-100 text-amber-700",
          cell.status === "no" && "bg-rose-50 text-rose-600",
        )}
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        <span className="sr-only">{STATUS_LABEL[cell.status]}:</span>
      </span>
      <span className={cn("text-[14px] leading-snug", brand ? "font-semibold text-brand-navy" : "text-brand-ink", compact && "text-[13px]")}>
        {cell.text}
      </span>
    </span>
  )
}

export function StatusLegend() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-brand-muted">
      <li className="flex items-center gap-2">
        <StatusDot status="yes" /> Included
      </li>
      <li className="flex items-center gap-2">
        <StatusDot status="partial" /> Limited, add-on or varies
      </li>
      <li className="flex items-center gap-2">
        <StatusDot status="no" /> Not available
      </li>
    </ul>
  )
}

function StatusDot({ status }: { status: CompareCell["status"] }) {
  return (
    <span
      aria-hidden
      className={cn(
        "h-3 w-3 rounded-full",
        status === "yes" && "bg-brand-blue",
        status === "partial" && "bg-amber-500",
        status === "no" && "bg-rose-500",
      )}
    />
  )
}

export function CompareDisclaimer({ className }: { className?: string }) {
  return (
    <p className={cn("mx-auto flex max-w-3xl items-start gap-2 text-[13px] leading-relaxed text-brand-muted", className)}>
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>
        Comparisons are based on publicly available information, last reviewed {COMPARE_REVIEWED}. Features, plans and
        pricing from other providers change over time and may vary by region or reseller, so please check with each
        provider for their latest details. All trademarks belong to their respective owners.
      </span>
    </p>
  )
}

const STEPS = [
  { title: "Book a free demo", text: "Tell us about your store and see SellSync working with products like yours." },
  { title: "We move your data", text: "Import your products, prices and customers from an Excel or CSV export, with our team on hand to help." },
  { title: "Set up your hardware", text: "Use supported equipment you already own or get a ready-to-use SellSync bundle." },
  { title: "Start selling", text: "Train your team in minutes and get support whenever you need it." },
]

export function SwitchingSteps({ className }: { className?: string }) {
  return (
    <section className={cn("brand-section bg-white", className)}>
      <div className="brand-container">
        <SectionHeader
          eyebrow="Switching is easy"
          title={
            <>
              Move to SellSync <span className="text-brand-orange">Without the Hassle.</span>
            </>
          }
          description="Most stores are up and running quickly. We handle the heavy lifting so you can keep serving customers."
          className="mb-10 md:mb-14"
        />
        <ol className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="relative rounded-2xl border border-brand-line bg-white p-6 shadow-[0_14px_34px_-26px_rgba(7,28,53,0.45)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-bold text-brand-navy">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
