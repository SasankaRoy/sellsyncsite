import { Link, Navigate, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Calendar, Check, CircleDot, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { gradientCtaButton, reveal } from "@/components/site/brand"
import { COMPARE_ROWS, COMPETITORS, SELLSYNC_VALUES, getCompetitor } from "@/components/site/compare-data"
import { CompareDisclaimer, StatusCell, StatusLegend, SwitchingSteps } from "@/components/site/compare-ui"
import { cn } from "@/lib/utils"

export default function CompareDetailPage() {
  const { slug } = useParams()
  const c = getCompetitor(slug)
  if (!c) return <Navigate to="/compare" replace />

  const others = COMPETITORS.filter((o) => o.slug !== c.slug)

  return (
    <SiteLayout
      title={`SellSync vs ${c.name}`}
      description={`Compare SellSync and ${c.name}: features, hardware, contracts and support for liquor, convenience, smoke and gas station stores.`}
    >
      <PageHero
        breadcrumb={`SellSync vs ${c.name}`}
        parent={{ label: "Compare", to: "/compare" }}
        eyebrow="Comparison"
        title={
          <>
            SellSync vs <span className="text-brand-orange">{c.name}.</span>
          </>
        }
        description={c.summary}
        secondaryAction={{ label: "Compare Plans", to: "/pricing#compare-plans" }}
      />

      {/* Quick verdict */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Quick verdict"
            title="Which One Is Right for You?"
            description={`Both systems can run a store. Here's when each one makes the most sense.`}
            className="mb-10 md:mb-12"
          />
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.2fr_1fr]">
            <motion.div
              {...reveal}
              className="relative overflow-hidden rounded-[24px] bg-brand-navy p-8 text-white shadow-[0_24px_60px_-34px_rgba(7,28,53,0.6)] sm:p-10"
            >
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
              <span className="relative inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-3 py-1 text-[12px] font-bold uppercase tracking-wide">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Recommended
              </span>
              <h3 className="relative mt-4 text-2xl font-extrabold md:text-[28px]">Choose SellSync if…</h3>
              <ul className="relative mt-6 space-y-3.5">
                {c.chooseSellSync.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[16px] leading-relaxed text-white/90">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-orange">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Button asChild className={cn(gradientCtaButton, "relative mt-8 h-12 px-6 text-base")}>
                <Link to="/demo">
                  <Calendar className="h-5 w-5" />
                  Book a Free Demo
                </Link>
              </Button>
            </motion.div>

            <motion.div {...reveal} className="rounded-[24px] border border-brand-line bg-white p-8 sm:p-10">
              <h3 className="text-2xl font-extrabold text-brand-navy md:text-[28px]">{c.name} may suit you if…</h3>
              <ul className="mt-6 space-y-3.5">
                {c.chooseThem.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[16px] leading-relaxed text-brand-ink">
                    <CircleDot className="mt-1 h-4 w-4 shrink-0 text-brand-muted" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-xl bg-brand-soft p-4 text-[15px] leading-relaxed text-brand-muted">
                Not sure? Our team will walk you through SellSync with your own products and tell you honestly whether it's
                the right fit.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature table */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Feature comparison"
            title={
              <>
                SellSync and {c.name}, <span className="text-brand-orange">Side by Side.</span>
              </>
            }
            className="mb-8 md:mb-10"
          />
          <StatusLegend />
          <motion.div {...reveal} className="mx-auto mt-8 max-w-5xl">
            <div className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[620px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-brand-line text-left shadow-[0_24px_60px_-40px_rgba(7,28,53,0.45)]">
                <caption className="sr-only">{`SellSync compared with ${c.name}`}</caption>
                <thead>
                  <tr>
                    <th scope="col" className="w-[34%] border-b border-brand-divider bg-brand-navy p-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white/70">
                      Feature
                    </th>
                    <th scope="col" className="w-[33%] border-b border-brand-divider bg-brand-navy p-5 text-lg font-extrabold text-white">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" aria-hidden />
                        SellSync
                      </span>
                    </th>
                    <th scope="col" className="border-b border-brand-divider bg-brand-navy p-5 text-lg font-bold text-white">
                      {c.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, i) => (
                    <tr key={row.key} className={i % 2 ? "bg-brand-soft/60" : "bg-white"}>
                      <th scope="row" className="border-b border-brand-divider p-5 text-[15px] font-semibold text-brand-ink">
                        {row.label}
                      </th>
                      <td className="border-b border-brand-divider bg-[#FFF6EE] p-5 align-top">
                        <StatusCell cell={SELLSYNC_VALUES[row.key]} brand />
                      </td>
                      <td className="border-b border-brand-divider p-5 align-top">
                        <StatusCell cell={c.values[row.key]} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
          <CompareDisclaimer className="mt-6" />
        </div>
      </section>

      {/* Key differences */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader eyebrow="Key differences" title="What Sets SellSync Apart" className="mb-10 md:mb-14" />
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {c.differences.map((d, i) => (
              <motion.div key={d.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="brand-card p-7">
                <span className="text-[40px] font-extrabold leading-none text-brand-orange/30">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-brand-navy">{d.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{d.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SwitchingSteps />

      {/* Other comparisons */}
      <section className="bg-brand-soft py-14 md:py-16">
        <div className="brand-container">
          <h2 className="text-center text-xl font-bold text-brand-navy md:text-2xl">More Comparisons</h2>
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/compare/${o.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-5 py-2.5 text-[15px] font-semibold text-brand-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                SellSync vs {o.name}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </SiteLayout>
  )
}
