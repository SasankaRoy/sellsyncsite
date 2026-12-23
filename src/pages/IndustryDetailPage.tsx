import { Link, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Calendar, Check, CircleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { gradientCtaButton, reveal } from "@/components/site/brand"
import { INDUSTRY_PAGES, findIndustry, industryPath } from "@/components/site/industries-data"
import { getPageSeo } from "@/lib/page-seo"
import NotFound from "@/pages/NotFound"

/** Detail page for one industry: /industries/liquor-stores, /industries/gas-stations, ... */
export default function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const industry = findIndustry(slug)
  if (!industry) return <NotFound />

  const others = INDUSTRY_PAGES.filter((i) => i.slug !== industry.slug)
  const Icon = industry.icon

  return (
    <SiteLayout title={`POS for ${industry.name}`} description={`SellSync POS for ${industry.name.toLowerCase()}: ${industry.summary}`}>
      <PageHero
        breadcrumb={industry.name}
        parent={{ label: "Industries", to: "/industries" }}
        eyebrow={getPageSeo(`/industries/${industry.slug}`)?.eyebrow ?? industry.name}
        title={
          <>
            {industry.heroTitle} <span className="text-brand-orange">{industry.heroHighlight}</span>
          </>
        }
        description={industry.intro}
        secondaryAction={{ label: "See Pricing", to: "/pricing" }}
        image={industry.heroImage}
        imagePosition={industry.heroImagePosition}
        imageSide={industry.heroImageSide}
        variant="photo"
      />

      {/* Challenges this industry faces, and how SellSync helps */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader eyebrow="Challenges we solve" title={industry.challengesTitle} />
          <ul className="grid gap-6 lg:grid-cols-3">
            {industry.challenges.map((c, i) => (
              <motion.li
                key={c.problem}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_14px_34px_-24px_rgba(7,28,53,0.45)]"
              >
                <div className="flex-1 p-6">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-brand-orange-dark">
                    <CircleAlert className="h-4 w-4" aria-hidden />
                    The challenge
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-brand-navy">{c.problem}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{c.detail}</p>
                </div>
                <div className="flex items-start gap-3 bg-brand-navy p-6 text-white">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-sky text-brand-navy">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <p className="text-[15px] leading-relaxed">
                    <span className="font-semibold text-brand-sky">With SellSync: </span>
                    {c.solution}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Key features for this industry */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow={`SellSync for ${industry.name}`}
            title={industry.featuresTitle}
            description={industry.summary}
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industry.features.map((f, i) => {
              const FIcon = f.icon
              return (
                <motion.li
                  key={f.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (i % 3) * 0.06 }}
                  className="brand-card flex flex-col p-6 shadow-[0_10px_30px_-20px_rgba(7,28,53,0.35)] transition-colors hover:border-brand-blue/40"
                >
                  <span className="brand-icon-tile">
                    <FIcon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-brand-navy">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{f.text}</p>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Spotlight with device mockup */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <motion.div
            {...reveal}
            className="grid overflow-hidden rounded-[24px] border border-brand-line bg-white shadow-[0_24px_60px_-34px_rgba(7,28,53,0.4)] lg:grid-cols-2"
          >
            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-brand-navy p-6 sm:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
              <img
                src={industry.spotlight.image}
                alt={industry.spotlight.imageAlt}
                width={1000}
                height={1000}
                loading="lazy"
                className="relative w-full max-w-[360px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] lg:max-w-[500px]"
              />
            </div>
            <div className="p-6 sm:p-10 lg:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange/10 px-3 py-1 text-[13px] font-semibold text-brand-orange-dark">
                <Icon className="h-4 w-4" aria-hidden />
                {industry.name}
              </span>
              <h2 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-tight text-brand-navy md:text-[36px]">
                {industry.spotlight.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-muted md:text-[17px]">{industry.spotlight.text}</p>
              <ul className="mt-6 space-y-3.5">
                {industry.spotlight.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[16px] font-medium text-brand-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-sky/15 text-brand-sky">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Button asChild className={`${gradientCtaButton} mt-8 h-12 px-6 text-base`}>
                <Link to="/demo">
                  <Calendar className="h-5 w-5" />
                  Book a Free Demo
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Business types */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Popular with"
            title={`Trusted by all kinds of ${industry.name.toLowerCase()}`}
            description="Whatever your format, SellSync adapts to the way you sell."
            className="mb-8 md:mb-10"
          />
          <motion.ul {...reveal} className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
            {industry.businesses.map((b) => (
              <li key={b} className="rounded-full border border-brand-line bg-white px-4 py-2 text-[15px] font-medium text-brand-ink">
                {b}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Other industries */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader eyebrow="More industries" title="Explore other industries we serve" className="mb-8 md:mb-10" />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {others.map((o) => {
              const OIcon = o.icon
              return (
                <li key={o.slug}>
                  <Link
                    to={industryPath(o.slug)}
                    className="group block overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_12px_30px_-20px_rgba(7,28,53,0.35)] transition-all hover:-translate-y-1 hover:border-brand-blue/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-brand-soft">
                      <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex items-center justify-between gap-2 p-4">
                      <span className="flex items-center gap-2 text-[15px] font-bold text-brand-navy sm:text-[17px]">
                        <OIcon className="hidden h-5 w-5 text-brand-blue sm:block" aria-hidden />
                        {o.name}
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-brand-blue transition-transform group-hover:translate-x-1" aria-hidden />
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <FinalCTA className="bg-brand-soft" />
    </SiteLayout>
  )
}
