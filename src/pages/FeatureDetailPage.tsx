import { Link, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"
import { FEATURES, featurePath, featuresOf, findFeature, groupOf } from "@/components/site/features-data"
import { findIndustry, industryPath } from "@/components/site/industries-data"
import { getPageSeo } from "@/lib/page-seo"
import NotFound from "@/pages/NotFound"

/** Detail page for one feature: /features/ai-invoice-scanning, /features/age-verification, ... */
export default function FeatureDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const feature = findFeature(slug)
  if (!feature) return <NotFound />

  const group = groupOf(feature)
  const Icon = feature.icon
  // Related: the rest of this feature's group, topped up with the next features in the list.
  const sameGroup = group ? featuresOf(group).filter((f) => f.slug !== feature.slug) : []
  const index = FEATURES.findIndex((f) => f.slug === feature.slug)
  const fillers = [...FEATURES.slice(index + 1), ...FEATURES.slice(0, index)].filter(
    (f) => f.slug !== feature.slug && !sameGroup.includes(f),
  )
  const related = [...sameGroup, ...fillers].slice(0, 3)
  const industries = feature.bestFor.map((s) => findIndustry(s)).filter((i) => i !== undefined)

  return (
    <SiteLayout title={feature.title} description={`${feature.title}: ${feature.text}`} image={feature.image}>
      <PageHero
        breadcrumb={feature.title}
        parent={{ label: "Features", to: "/features" }}
        eyebrow={getPageSeo(`/features/${feature.slug}`)?.eyebrow ?? group?.tab ?? "Feature"}
        title={
          <>
            {feature.heroTitle} <span className="text-brand-orange">{feature.heroHighlight}</span>
          </>
        }
        description={feature.intro}
        secondaryAction={{ label: "See Pricing", to: "/pricing" }}
        visual={
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute inset-[12%] rounded-full bg-brand-blue/40 blur-3xl" />
            <img
              src={feature.image}
              alt={feature.imageAlt}
              width={1000}
              height={1000}
              className="relative w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
            />
            <span className="absolute bottom-[10%] left-0 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[14px] font-semibold text-brand-navy shadow-[0_18px_36px_-14px_rgba(0,0,0,0.5)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-orange text-white">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              {feature.title}
            </span>
          </div>
        }
      />

      {/* Capabilities */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="What you can do"
            title={feature.title}
            description={feature.text}
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {feature.capabilities.map((c, i) => (
              <motion.li
                key={c.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: (i % 2) * 0.06 }}
                className="flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-soft/60 p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white">
                  <CheckCircle2 className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-brand-navy">{c.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-brand-muted">{c.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader eyebrow="How it works" title="Up and running in three simple steps" />
          <ol className="grid gap-6 md:grid-cols-3">
            {feature.steps.map((s, i) => (
              <motion.li
                key={s.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className="relative rounded-2xl border border-brand-line bg-white p-6 pt-8 shadow-[0_14px_34px_-24px_rgba(7,28,53,0.45)]"
              >
                <span className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(180deg,#FF851B,#B94700)] text-lg font-extrabold text-white shadow-[0_8px_18px_-6px_rgba(255,133,27,0.7)]">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold text-brand-navy">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <motion.div {...reveal} className="relative overflow-hidden rounded-[24px] bg-brand-navy p-8 text-white sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky/60 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em]">
                <Sparkles className="h-4 w-4 text-brand-sky" aria-hidden />
                Why it matters
              </span>
              <h2 className="mt-4 max-w-2xl text-[28px] font-bold leading-tight md:text-[36px]">The difference it makes in your store</h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-3">
                {feature.benefits.map((b) => (
                  <li key={b.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-lg font-semibold text-brand-sky">{b.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/80">{b.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Best for + related */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="brand-eyebrow">Popular with</span>
            <h2 className="mt-4 text-[26px] font-extrabold leading-tight text-brand-navy md:text-[30px]">Especially useful for</h2>
            <ul className="mt-6 space-y-3">
              {industries.map((ind) => {
                const IIcon = ind.icon
                return (
                  <li key={ind.slug}>
                    <Link
                      to={industryPath(ind.slug)}
                      className="group flex items-center gap-3 rounded-xl border border-brand-line bg-white p-4 font-semibold text-brand-navy transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                        <IIcon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="flex-1">{ind.name}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <span className="brand-eyebrow">Related features</span>
            <h2 className="mt-4 text-[26px] font-extrabold leading-tight text-brand-navy md:text-[30px]">Works great with</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => {
                const RIcon = r.icon
                return (
                  <li key={r.slug}>
                    <Link
                      to={featurePath(r.slug)}
                      className="group flex h-full flex-col rounded-2xl border border-brand-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-brand-blue/40"
                    >
                      <span className="brand-icon-tile">
                        <RIcon className="h-6 w-6" aria-hidden />
                      </span>
                      <h3 className="mt-3 flex-1 text-[16px] font-semibold leading-snug text-brand-navy group-hover:text-brand-blue">{r.title}</h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-blue">
                        Learn more
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Link to="/features" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-navy">
              View all features
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA className="bg-white" />
    </SiteLayout>
  )
}
