import { Fragment, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useQuery } from "@tanstack/react-query"
import {
  BarChart3,
  Building2,
  Check,
  ChevronDown,
  CreditCard,
  Headphones,
  Minus,
  Package,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react"
import { SectionHeader } from "@/components/site/section-header"
import { reveal } from "@/components/site/brand"
import { fetchPlanList, type PlanItem } from "@/lib/services/planList"
import { cn } from "@/lib/utils"

/**
 * Plan-by-plan feature comparison on the Pricing page.
 * Edit PLAN_FEATURES to change what each plan includes:
 * `true` = included, `false` = not included, a string = shown as text (e.g. "Add-on").
 * Prices and store limits come from the live plan list, with the values below as a fallback.
 */

type PlanKey = "starter" | "pro" | "enterprise"
type Cell = boolean | string
type Row = { label: string; note?: string; to?: string; values: Record<PlanKey, Cell> }
type Group = { title: string; icon: LucideIcon; rows: Row[] }

const PLANS: { key: PlanKey; name: string; tagline: string; locations: number }[] = [
  { key: "starter", name: "Starter", tagline: "For up to 2 stores", locations: 2 },
  { key: "pro", name: "Pro", tagline: "Our most popular plan", locations: 8 },
  { key: "enterprise", name: "Enterprise", tagline: "For large multi-store businesses", locations: 15 },
]

const all = (v: Cell): Record<PlanKey, Cell> => ({ starter: v, pro: v, enterprise: v })
const fromPro: Record<PlanKey, Cell> = { starter: false, pro: true, enterprise: true }
const enterpriseOnly: Record<PlanKey, Cell> = { starter: false, pro: false, enterprise: true }

const PLAN_FEATURES: Group[] = [
  {
    title: "Checkout & Payments",
    icon: CreditCard,
    rows: [
      { label: "Fast checkout", note: "Scan, tap and pay in seconds", to: "/features/cloud-pos", values: all(true) },
      { label: "Card, cash & split payments", to: "/features/payment-processing", values: all(true) },
      { label: "Barcode scanning & label printing", to: "/features/barcode-label-printing", values: all(true) },
      { label: "Age verification at checkout", to: "/features/age-verification", values: all(true) },
      { label: "Offline mode", note: "Keep selling when the internet drops", to: "/features/offline-pos", values: all(true) },
      { label: "Promotions & discounts", to: "/features/promotions-discounts", values: all(true) },
    ],
  },
  {
    title: "Inventory",
    icon: Package,
    rows: [
      { label: "Product & stock tracking", to: "/features/real-time-inventory", values: { starter: "Basic", pro: "Advanced", enterprise: "Advanced" } },
      { label: "Purchase ordering", to: "/features/purchase-ordering", values: fromPro },
      { label: "Vendor management", to: "/features/vendor-management", values: fromPro },
      { label: "AI invoice scanning", note: "Turn vendor invoices into stock in one click", to: "/features/ai-invoice-scanning", values: fromPro },
    ],
  },
  {
    title: "Customers & Marketing",
    icon: Sparkles,
    rows: [
      { label: "Customer profiles", values: all(true) },
      { label: "Loyalty & rewards", to: "/features/loyalty-rewards", values: fromPro },
      { label: "Email marketing workflows", values: fromPro },
    ],
  },
  {
    title: "Employees",
    icon: Users,
    rows: [
      { label: "Employee management & clock-in", to: "/features/employee-time-clock", values: all(true) },
      { label: "User roles & permissions", to: "/features/employee-permissions", values: { starter: "Basic", pro: "Advanced", enterprise: "Advanced" } },
      { label: "Cash drawer reconciliation", to: "/features/cash-reconciliation", values: all(true) },
    ],
  },
  {
    title: "Reports & Analytics",
    icon: BarChart3,
    rows: [
      { label: "Sales dashboard", values: all(true) },
      { label: "Advanced sales & profit reports", to: "/features/sales-profit-analytics", values: fromPro },
      { label: "Automated reports", to: "/features/automated-reports", values: fromPro },
      { label: "Mobile app", values: { starter: "Add-on", pro: "Add-on", enterprise: true } },
    ],
  },
  {
    title: "Multi-Store",
    icon: Building2,
    rows: [
      { label: "Store locations included", values: { starter: "Up to 2", pro: "Up to 8", enterprise: "Up to 15" } },
      { label: "Multi-store management", to: "/features/multi-store", values: fromPro },
      { label: "Remote management", note: "Check your store from anywhere", to: "/features/remote-management", values: all(true) },
    ],
  },
  {
    title: "Support & Setup",
    icon: Headphones,
    rows: [
      { label: "Email support", values: all(true) },
      { label: "Phone support", values: fromPro },
      { label: "Dedicated account manager", values: enterpriseOnly },
      { label: "On-site setup", values: enterpriseOnly },
      { label: "Free software updates", values: all(true) },
      { label: "No long-term contracts", values: all(true) },
    ],
  },
]

// Groups shown before "Show all features" is pressed.
const INITIAL_GROUPS = 3

function findPlan(plans: PlanItem[] | undefined, key: PlanKey) {
  return plans?.find((p) => {
    const name = p.plan_name.trim().toLowerCase()
    return key === "pro" ? name === "pro" || name === "professional" : name === key
  })
}

function CellValue({ value, highlight }: { value: Cell; highlight?: boolean }) {
  if (value === true) {
    return (
      <span
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-full",
          highlight ? "bg-brand-orange/15 text-brand-orange-dark" : "bg-brand-blue/10 text-brand-blue",
        )}
      >
        <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
        <span className="sr-only">Included</span>
      </span>
    )
  }
  if (value === false) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center text-brand-muted/50">
        <Minus className="h-4 w-4" aria-hidden />
        <span className="sr-only">Not included</span>
      </span>
    )
  }
  return <span className="text-[14px] font-semibold text-brand-ink">{value}</span>
}

export function PlanComparisonTable() {
  const [expanded, setExpanded] = useState(false)
  // Same query as the pricing cards, so the data is shared from the cache.
  const { data, isPending } = useQuery({
    queryKey: ["public-plan-list", 1, 10],
    queryFn: () => fetchPlanList({ page: 1, limit: 10 }),
  })

  const plans = PLANS.map((p) => {
    const live = findPlan(data?.results, p.key)
    const locations = live?.number_of_locations ?? p.locations
    // Same wording as the pricing cards above the table.
    const tagline = p.key === "starter" && locations > 1 ? `For up to ${locations} stores` : p.tagline
    return { ...p, tagline, price: live?.monthly_price, locations }
  })
  const groups = expanded ? PLAN_FEATURES : PLAN_FEATURES.slice(0, INITIAL_GROUPS)

  const cellFor = (row: Row, key: PlanKey): Cell => {
    if (row.label === "Store locations included") {
      const n = plans.find((p) => p.key === key)?.locations
      return n ? `Up to ${n}` : row.values[key]
    }
    return row.values[key]
  }

  return (
    <section id="compare-plans" className="brand-section scroll-mt-20 bg-brand-soft">
      <div className="brand-container">
        <SectionHeader
          eyebrow="Compare plans"
          title={
            <>
              Compare Every Feature, <span className="text-brand-orange">Plan by Plan.</span>
            </>
          }
          description="See exactly what's included in Starter, Pro and Enterprise, so you can pick the plan that fits your store today and grow into the next one."
          className="mb-10 md:mb-12"
        />

        <motion.div {...reveal} className="mx-auto max-w-6xl">
          <div className="no-scrollbar overflow-x-auto lg:overflow-visible">
            <table className="w-full table-fixed border-separate border-spacing-0 rounded-2xl border border-brand-line bg-white text-left shadow-[0_24px_60px_-40px_rgba(7,28,53,0.45)]">
              <caption className="sr-only">SellSync plan feature comparison</caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[34%] rounded-tl-2xl border-b border-brand-divider bg-white px-3 py-4 align-bottom sm:w-[38%] sm:p-6 lg:sticky lg:top-20 lg:z-20"
                  >
                    <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-muted">Features</span>
                  </th>
                  {plans.map((p, i) => {
                    const featured = p.key === "pro"
                    return (
                      <th
                        key={p.key}
                        scope="col"
                        className={cn(
                          "relative border-b border-brand-divider px-1.5 py-4 text-center align-bottom sm:p-6 lg:sticky lg:top-20 lg:z-10",
                          featured ? "bg-[#FFF6EE]" : "bg-white",
                          i === plans.length - 1 && "rounded-tr-2xl",
                        )}
                      >
                        {featured && (
                          <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#FF851B,#E8690C)]" aria-hidden />
                        )}
                        {featured && (
                          <span className="mb-2 inline-block rounded-full bg-brand-orange px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white sm:px-2.5 sm:text-[11px]">
                            <span className="hidden sm:inline">Most </span>Popular
                          </span>
                        )}
                        <span className="block text-[14px] font-extrabold text-brand-navy sm:text-xl">{p.name}</span>
                        <span className="mt-1 hidden text-[13px] font-normal text-brand-muted sm:block">{p.tagline}</span>
                        <span className="mt-3 block text-brand-navy">
                          {p.price != null ? (
                            <>
                              <span className="text-lg font-extrabold sm:text-[28px]">${p.price}</span>
                              <span className="block text-[12px] font-medium text-brand-muted sm:inline sm:text-[13px]">/mo</span>
                            </>
                          ) : isPending ? (
                            <span className="inline-block h-7 w-20 animate-pulse rounded bg-brand-soft" aria-label="Loading price" />
                          ) : (
                            <a href="#plans" className="text-[14px] font-semibold text-brand-blue hover:text-brand-navy">
                              See pricing
                            </a>
                          )}
                        </span>
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => (
                  <Fragment key={group.title}>
                    <tr>
                      <th
                        scope="colgroup"
                        colSpan={plans.length + 1}
                        className="border-b border-brand-divider bg-brand-soft px-4 py-3 sm:px-6"
                      >
                        <span className="inline-flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-brand-navy sm:text-[14px]">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-navy text-white">
                            <group.icon className="h-4 w-4" aria-hidden />
                          </span>
                          {group.title}
                        </span>
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="group/row">
                        <th
                          scope="row"
                          className="border-b border-brand-divider bg-white px-3 py-3.5 font-normal transition-colors group-hover/row:bg-brand-soft/60 sm:px-6"
                        >
                          {row.to ? (
                            <Link to={row.to} className="text-[14px] font-semibold text-brand-ink hover:text-brand-blue sm:text-[15px]">
                              {row.label}
                            </Link>
                          ) : (
                            <span className="text-[14px] font-semibold text-brand-ink sm:text-[15px]">{row.label}</span>
                          )}
                          {row.note && <span className="mt-0.5 hidden text-[13px] text-brand-muted sm:block">{row.note}</span>}
                        </th>
                        {plans.map((p) => (
                          <td
                            key={p.key}
                            className={cn(
                              "border-b border-brand-divider px-1 py-3.5 text-center transition-colors sm:px-4 group-hover/row:bg-brand-soft/60",
                              p.key === "pro" && "bg-[#FFF6EE]/70",
                            )}
                          >
                            <CellValue value={cellFor(row, p.key)} highlight={p.key === "pro"} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
                <tr>
                  <td className="rounded-bl-2xl bg-white px-3 py-4 sm:p-6">
                    <span className="text-[12px] text-brand-muted sm:text-[14px]">Prices in USD, billed monthly.</span>
                  </td>
                  {plans.map((p, i) => (
                    <td
                      key={p.key}
                      className={cn(
                        "px-1.5 py-4 text-center sm:p-6",
                        p.key === "pro" && "bg-[#FFF6EE]/70",
                        i === plans.length - 1 && "rounded-br-2xl",
                      )}
                    >
                      <a
                        href="#plans"
                        className={cn(
                          "inline-flex h-11 w-full max-w-[160px] items-center justify-center rounded-[10px] text-[13px] font-semibold sm:text-[15px] transition-colors",
                          p.key === "pro"
                            ? "bg-[linear-gradient(180deg,#FF851B_0%,#E8690C_55%,#B94700_100%)] font-bold text-white shadow-[0_8px_22px_-8px_rgba(255,133,27,0.75)] hover:brightness-110"
                            : "border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white",
                        )}
                      >
                        <span className="hidden sm:inline">Choose&nbsp;</span>
                        {p.name}
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="compare-plans"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-brand-line bg-white px-6 text-base font-semibold text-brand-navy shadow-sm transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              {expanded ? "Show fewer features" : `Show all ${PLAN_FEATURES.reduce((n, g) => n + g.rows.length, 0)} features`}
              <ChevronDown className={cn("h-5 w-5 transition-transform", expanded && "rotate-180")} aria-hidden />
            </button>
            <p className="text-center text-[15px] text-brand-muted">
              Switching from another POS?{" "}
              <Link to="/compare" className="font-semibold text-brand-blue hover:text-brand-navy">
                See how SellSync compares
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
