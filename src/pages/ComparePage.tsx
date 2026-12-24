import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, BadgeDollarSign, Boxes, Headphones, ShieldCheck, type LucideIcon } from "lucide-react"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"
import { COMPARE_ROWS, COMPETITORS, SELLSYNC_VALUES } from "@/components/site/compare-data"
import { CompareDisclaimer, StatusCell, StatusLegend, SwitchingSteps } from "@/components/site/compare-ui"
import { MigrationSection } from "@/components/site/migration-section"

const REASONS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Built for regulated products", text: "Age verification prompts and ID scanning help cashiers check ID on every restricted sale." },
  { icon: Boxes, title: "Inventory without the typing", text: "AI invoice scanning, purchase orders and case pricing keep stock right with less work." },
  { icon: BadgeDollarSign, title: "Clear, honest pricing", text: "Simple monthly plans with no hidden fees and no long-term contracts." },
  { icon: Headphones, title: "Real people, any time", text: "24/7 support, guided setup and a dedicated account manager on Enterprise." },
]

export default function ComparePage() {
  return (
    <SiteLayout
      title="Compare SellSync POS"
      description="See how SellSync compares with Square, Clover, Lightspeed and traditional POS systems for liquor, convenience, smoke and gas station stores."
    >
      <PageHero
        breadcrumb="Compare"
        eyebrow="Compare POS systems"
        title={
          <>
            See Why Stores Switch <span className="text-brand-orange">to SellSync.</span>
          </>
        }
        description="An honest look at how SellSync compares with other popular POS systems, so you can choose the right fit for your store."
        secondaryAction={{ label: "Compare Plans", to: "/pricing#compare-plans" }}
      />

      {/* Competitor cards */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Side-by-side comparisons"
            title="Choose a Comparison"
            description="Pick the system you use today, or the one you're considering, for a detailed side-by-side look."
            className="mb-10 md:mb-12"
          />
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2">
            {COMPETITORS.map((c, i) => (
              <motion.div key={c.slug} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}>
                <Link
                  to={`/compare/${c.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-line bg-white p-6 shadow-[0_14px_34px_-26px_rgba(7,28,53,0.45)] transition-all hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-[0_24px_50px_-30px_rgba(7,28,53,0.5)] sm:p-8"
                >
                  <span className="flex flex-wrap items-center gap-3 text-[22px] font-extrabold text-brand-navy">
                    SellSync
                    <span className="rounded-full bg-brand-orange px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wide text-white">vs</span>
                    {c.name}
                  </span>
                  <span className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-muted">{c.short}</span>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue group-hover:text-brand-navy">
                    See the comparison
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview matrix */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="At a glance"
            title={
              <>
                How SellSync <span className="text-brand-orange">Stacks Up.</span>
              </>
            }
            description="The features that matter most to liquor, convenience, smoke and gas station stores, compared in one view."
            className="mb-8 md:mb-10"
          />
          <StatusLegend />
          <motion.div {...reveal} className="mx-auto mt-8 max-w-7xl">
            <p className="mb-3 text-center text-[13px] text-brand-muted xl:hidden">Swipe sideways to see every system.</p>
            <div className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[1040px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-brand-line text-left">
                <caption className="sr-only">SellSync compared with other POS systems</caption>
                <thead>
                  <tr>
                    <th scope="col" className="sticky left-0 z-10 w-[220px] border-b border-brand-divider bg-brand-navy p-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white/70">
                      Feature
                    </th>
                    <th scope="col" className="border-b border-brand-divider bg-brand-navy p-4 text-base font-extrabold text-white">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" aria-hidden />
                        SellSync
                      </span>
                    </th>
                    {COMPETITORS.map((c) => (
                      <th key={c.slug} scope="col" className="border-b border-brand-divider bg-brand-navy p-4 text-[15px] font-bold text-white">
                        <Link to={`/compare/${c.slug}`} className="hover:text-brand-sky">
                          {c.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, i) => (
                    <tr key={row.key} className={i % 2 ? "bg-brand-soft/60" : "bg-white"}>
                      <th scope="row" className="sticky left-0 z-[5] border-b border-brand-divider bg-inherit p-4 text-[14px] font-semibold text-brand-ink">
                        {row.label}
                      </th>
                      <td className="border-b border-brand-divider bg-[#FFF6EE] p-4 align-top">
                        <StatusCell cell={SELLSYNC_VALUES[row.key]} brand />
                      </td>
                      {COMPETITORS.map((c) => (
                        <td key={c.slug} className="border-b border-brand-divider p-4 align-top">
                          <StatusCell cell={c.values[row.key]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
          <CompareDisclaimer className="mt-6" />
        </div>
      </section>

      {/* Why stores switch */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Why SellSync"
            title="Why Store Owners Make the Switch"
            description="SellSync is built around the way independent retailers really work."
            className="mb-10 md:mb-14"
          />
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((r, i) => (
              <motion.div key={r.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="brand-card p-6">
                <span className="brand-icon-tile">
                  <r.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-brand-navy">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{r.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MigrationSection />

      <SwitchingSteps className="bg-brand-soft" />

      <FinalCTA />
    </SiteLayout>
  )
}
