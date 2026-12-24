import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Check,
  CircleAlert,
  Copy,
  DatabaseBackup,
  FileSpreadsheet,
  FileWarning,
  Headphones,
  ListChecks,
  Shuffle,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/site/section-header"
import { ctaButton, outlineButton, reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/**
 * Only switch these on once the import is confirmed to work in the product.
 * - VENDOR_IMPORT_SUPPORTED: adds "Vendors" to the template list.
 * - VERIFIED_SOURCES: names of POS systems we have verified imports from
 *   (e.g. "Santé POS"). Leave empty until each one is tested.
 */
const VENDOR_IMPORT_SUPPORTED = false
const VERIFIED_SOURCES: string[] = []

const TEMPLATE_FIELDS: { group: string; fields: string[] }[] = [
  { group: "Products", fields: ["Product name", "UPC / barcode", "Category", "Quantity on hand", "Cost", "Retail price"] },
  { group: "Customers", fields: ["Customer name", "Phone number", "Loyalty points"] },
  ...(VENDOR_IMPORT_SUPPORTED ? [{ group: "Vendors", fields: ["Vendor name", "Contact details"] }] : []),
]

const SAFEGUARDS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Shuffle, title: "Field mapping", text: "Match the columns in your file to SellSync fields, even if your old system named them differently." },
  { icon: Copy, title: "Duplicate check", text: "Repeated UPCs and customer phone numbers are flagged before anything is imported." },
  { icon: ListChecks, title: "Validation preview", text: "Review every row first: missing prices, bad barcodes and wrong formats are highlighted." },
  { icon: FileWarning, title: "Rejected rows & export log", text: "Rows that can't be imported are set aside with a reason, and you can export the log to fix them." },
  { icon: DatabaseBackup, title: "Backup & recovery", text: "Your data is backed up before the import, so it can be restored if something needs to be undone." },
  { icon: Headphones, title: "Assisted migration", text: "Prefer not to do it yourself? Our team can prepare and import your files with you." },
]

type RowStatus = "ok" | "duplicate" | "rejected"

const SAMPLE = {
  Products: {
    columns: ["Product name", "UPC", "Category", "Qty", "Cost", "Price"],
    mapping: [
      ["Item Description", "Product name"],
      ["Barcode", "UPC"],
      ["On Hand", "Qty"],
    ],
    rows: [
      { cells: ["Sparkling Water 12oz", "012345678905", "Beverages", "48", "$0.62", "$1.49"], status: "ok" },
      { cells: ["Potato Chips Original", "036000291452", "Snacks", "30", "$1.10", "$2.29"], status: "ok" },
      { cells: ["Sparkling Water 12oz", "012345678905", "Beverages", "12", "$0.62", "$1.49"], status: "duplicate" },
      { cells: ["Phone Charger USB-C", "—", "Accessories", "6", "$4.00", ""], status: "rejected" },
    ],
  },
  Customers: {
    columns: ["Customer name", "Phone", "Loyalty points"],
    mapping: [
      ["Full Name", "Customer name"],
      ["Mobile", "Phone"],
      ["Reward Pts", "Loyalty points"],
    ],
    rows: [
      { cells: ["Maria Lopez", "(555) 014-2290", "320"], status: "ok" },
      { cells: ["James Carter", "(555) 018-7741", "85"], status: "ok" },
      { cells: ["Maria Lopez", "(555) 014-2290", "320"], status: "duplicate" },
      { cells: ["A. Patel", "55501", "40"], status: "rejected" },
    ],
  },
} satisfies Record<string, { columns: string[]; mapping: string[][]; rows: { cells: string[]; status: RowStatus }[] }>

type Tab = keyof typeof SAMPLE

const STATUS_STYLE: Record<RowStatus, { label: string; className: string }> = {
  ok: { label: "Ready", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  duplicate: { label: "Duplicate", className: "bg-amber-50 text-amber-800 ring-amber-200" },
  rejected: { label: "Rejected", className: "bg-red-50 text-red-700 ring-red-200" },
}

function ImportPreview() {
  const [tab, setTab] = useState<Tab>("Products")
  const data = SAMPLE[tab]
  const counts = data.rows.reduce<Record<RowStatus, number>>(
    (acc, r) => ({ ...acc, [r.status]: acc[r.status] + 1 }),
    { ok: 0, duplicate: 0, rejected: 0 },
  )

  return (
    <div className="brand-card overflow-hidden shadow-[0_20px_50px_-24px_rgba(7,28,53,0.35)]">
      {/* Window header */}
      <div className="flex items-center justify-between gap-3 bg-brand-navy px-4 py-3 text-white sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <FileSpreadsheet className="h-4 w-4 shrink-0 text-brand-sky" aria-hidden />
          <span className="truncate text-sm font-semibold">{tab.toLowerCase()}-import.csv</span>
        </div>
        <span className="hidden shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[11px] sm:inline-flex font-semibold uppercase tracking-wide">
          Validation preview
        </span>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Sample import file" className="flex gap-1 border-b border-brand-divider bg-brand-soft px-3 pt-2">
        {(Object.keys(SAMPLE) as Tab[]).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "-mb-px rounded-t-lg border px-4 py-2 text-sm font-semibold transition-colors",
              tab === t
                ? "border-brand-line border-b-white bg-white text-brand-navy"
                : "border-transparent text-brand-muted hover:text-brand-navy",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Field mapping */}
      <div className="border-b border-brand-divider px-4 py-3 sm:px-5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-muted">Field mapping</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {data.mapping.map(([from, to]) => (
            <span key={from} className="inline-flex items-center gap-1.5 rounded-md border border-brand-line bg-white px-2 py-1 text-[12px]">
              <span className="text-brand-muted">{from}</span>
              <ArrowRight className="h-3 w-3 text-brand-blue" aria-hidden />
              <span className="font-semibold text-brand-navy">{to}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div className="no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-[13px]">
          <thead className="bg-brand-soft text-[11px] uppercase tracking-wide text-brand-muted">
            <tr>
              {data.columns.map((c) => (
                <th key={c} scope="col" className="px-3 py-2 font-semibold first:pl-5">
                  {c}
                </th>
              ))}
              <th scope="col" className="px-3 py-2 pr-5 font-semibold">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r, i) => (
              <tr
                key={i}
                className={cn(
                  "border-t border-brand-divider",
                  r.status === "duplicate" && "bg-amber-50/40",
                  r.status === "rejected" && "bg-red-50/40",
                )}
              >
                {r.cells.map((cell, j) => (
                  <td key={j} className="whitespace-nowrap px-3 py-2.5 text-brand-ink first:pl-5">
                    {cell || <span className="text-red-600">Missing</span>}
                  </td>
                ))}
                <td className="px-3 py-2.5 pr-5">
                  <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1", STATUS_STYLE[r.status].className)}>
                    {STATUS_STYLE[r.status].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-divider bg-brand-soft px-4 py-3 text-[12px] sm:px-5">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-brand-muted">
          <span className="inline-flex items-center gap-1">
            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> {counts.ok} ready
          </span>
          <span className="inline-flex items-center gap-1">
            <Copy className="h-3.5 w-3.5 text-amber-600" aria-hidden /> {counts.duplicate} duplicate
          </span>
          <span className="inline-flex items-center gap-1">
            <CircleAlert className="h-3.5 w-3.5 text-red-600" aria-hidden /> {counts.rejected} rejected
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-brand-blue">
          <FileWarning className="h-3.5 w-3.5" aria-hidden /> Export log
        </span>
      </div>
    </div>
  )
}

export function MigrationSection({ className }: { className?: string }) {
  return (
    <section className={cn("brand-section bg-white", className)} aria-labelledby="migration-heading">
      <div className="brand-container">
        <SectionHeader
          eyebrow="Effortless migration"
          title={
            <span id="migration-heading">
              Bring Your Data. <span className="text-brand-orange">Skip the Re-Typing.</span>
            </span>
          }
          description="Export your products and customers from your current system to Excel or CSV, and SellSync checks every row before anything goes live."
          className="mb-10 md:mb-14"
        />

        <div className="mx-auto grid max-w-6xl gap-10">
          <motion.div {...reveal} className="mx-auto w-full min-w-0 max-w-4xl">
            <ImportPreview />
            <p className="mt-3 text-center text-[12px] text-brand-muted">Sample data for illustration.</p>
          </motion.div>

          <ul className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFEGUARDS.map((s, i) => (
              <motion.li
                key={s.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.05 }}
                className="brand-card flex gap-4 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-base font-bold text-brand-navy">{s.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-brand-muted">{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Template fields + CTA */}
        <motion.div
          {...reveal}
          className="mx-auto mt-10 grid max-w-6xl gap-8 rounded-2xl bg-brand-navy p-6 text-white sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center"
        >
          <div>
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-brand-sky" aria-hidden />
              <h3 className="text-lg font-bold">What the Excel/CSV template covers</h3>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {TEMPLATE_FIELDS.map((g) => (
                <div key={g.group}>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-brand-sky">{g.group}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {g.fields.map((f) => (
                      <li key={f} className="rounded-md bg-white/10 px-2.5 py-1 text-[13px]">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-relaxed text-white/70">
              {VERIFIED_SOURCES.length > 0
                ? `Verified imports from ${VERIFIED_SOURCES.join(", ")}. Other systems work through the Excel/CSV template.`
                : "Coming from another POS? If it can export to Excel or CSV, we'll check your file and confirm what can be imported."}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:items-stretch">
            <p className="text-[15px] leading-relaxed text-white/85">
              See an import in your demo, or let our team handle the migration for you.
            </p>
            <Button asChild className={cn(ctaButton, "w-full")}>
              <Link to="/demo">
                Book a Free Demo <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild className={cn(outlineButton, "w-full border-white bg-transparent text-white hover:bg-white hover:text-brand-navy")}>
              <Link to="/contact">Request Assisted Migration</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
