import { useRef, useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Check } from "lucide-react"
import { SectionHeader } from "@/components/site/section-header"
import { reveal } from "@/components/site/brand"
import {
  FEATURE_GROUPS,
  TOTAL_FEATURES,
  featurePath,
  featuresOf,
  type FeatureDetail,
  type FeatureGroup,
} from "@/components/site/features-data"
import { cn } from "@/lib/utils"

/**
 * POS & software features: 18 SellSync features in six groups (data in features-data.ts).
 * `tabs` (landing page) shows one group at a time; `directory` (Features page) lists every
 * group with cards. Every feature links to its own page at /features/:slug.
 */

/* ------------------------------ Building blocks ------------------------------ */

function FeatureRow({ feature }: { feature: FeatureDetail }) {
  const Icon = feature.icon
  return (
    <li>
      <Link
        to={featurePath(feature.slug)}
        className="group flex items-start gap-4 rounded-xl border border-brand-line bg-white p-4 transition-colors hover:border-brand-blue/40 hover:bg-brand-soft/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="text-[16px] font-semibold leading-snug text-brand-navy group-hover:text-brand-blue md:text-[17px]">{feature.title}</h4>
          <p className="mt-1 text-[14px] leading-relaxed text-brand-muted md:text-[15px]">{feature.text}</p>
        </div>
        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand-blue opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
      </Link>
    </li>
  )
}

function Mockup({ group }: { group: FeatureGroup }) {
  return (
    <div className="relative flex h-full min-h-[260px] items-center justify-center overflow-hidden bg-brand-navy p-6 sm:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
      <img
        src={group.image}
        alt={group.imageAlt}
        width={1000}
        height={1000}
        loading="lazy"
        className="relative w-full max-w-[360px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] lg:max-w-[520px]"
      />
    </div>
  )
}

function GroupPanel({ group }: { group: FeatureGroup }) {
  const Icon = group.icon
  const titleId = `${group.id}-title`
  return (
    <article
      aria-labelledby={titleId}
      className="grid overflow-hidden rounded-[24px] border border-brand-line bg-white shadow-[0_24px_60px_-34px_rgba(7,28,53,0.4)] lg:grid-cols-2"
    >
      <div className="p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange/10 px-3 py-1 text-[13px] font-semibold text-brand-orange-dark">
          <Icon className="h-4 w-4" aria-hidden />
          {group.tab} · {group.features.length} features
        </span>
        <h3 id={titleId} className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-tight text-brand-navy md:text-[34px]">
          {group.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-brand-muted md:text-[17px]">{group.intro}</p>
        <ul className="mt-6 space-y-3">
          {featuresOf(group).map((f) => (
            <FeatureRow key={f.slug} feature={f} />
          ))}
        </ul>
      </div>
      <div className="order-first lg:order-last">
        <Mockup group={group} />
      </div>
    </article>
  )
}

/* ------------------------------ Landing: tabs ------------------------------ */

function FeatureTabs() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const group = FEATURE_GROUPS[active]

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = FEATURE_GROUPS.length - 1
    let next = active
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1
    else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = last
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="SellSync feature groups"
        onKeyDown={onKeyDown}
        className="no-scrollbar -mx-4 mb-6 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-6 lg:overflow-visible"
      >
        {FEATURE_GROUPS.map((g, i) => {
          const Icon = g.icon
          const selected = i === active
          return (
            <button
              key={g.id}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={selected}
              aria-controls={`panel-${g.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-full border py-2 pl-2 pr-4 text-left transition-all lg:flex-col lg:items-start lg:gap-3 lg:rounded-2xl lg:p-4",
                selected
                  ? "border-brand-navy bg-brand-navy text-white shadow-[0_14px_30px_-14px_rgba(7,28,53,0.9)]"
                  : "border-brand-line bg-white text-brand-ink hover:-translate-y-0.5 hover:border-brand-blue",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full lg:h-10 lg:w-10 lg:rounded-xl",
                  selected ? "bg-brand-orange text-white" : "bg-brand-blue/10 text-brand-blue",
                )}
              >
                <Icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
              </span>
              <span className="whitespace-nowrap text-[14px] font-semibold leading-tight lg:whitespace-normal lg:text-[15px]">{g.tab}</span>
              <span className={cn("hidden text-[13px] lg:block", selected ? "text-white/70" : "text-brand-muted")}>
                {g.features.length} features
              </span>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" id={`panel-${group.id}`} aria-labelledby={`tab-${group.id}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <GroupPanel group={group} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 text-center">
        <Link to="/features" className="inline-flex items-center gap-2 text-base font-semibold text-brand-blue hover:text-brand-navy">
          Explore all {TOTAL_FEATURES} features
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </>
  )
}

/* -------------------------- Features page: directory -------------------------- */

function DirectoryCard({
  feature,
  index,
  wide,
  span,
  detailed = false,
}: {
  feature: FeatureDetail
  index: number
  wide: boolean
  span: boolean
  /** Show each capability with its one-line explanation (used when a group has only two features). */
  detailed?: boolean
}) {
  const Icon = feature.icon
  return (
    <motion.li
      {...reveal}
      transition={{ ...reveal.transition, delay: (index % 2) * 0.06 }}
      className={cn(span && "sm:col-span-2")}
    >
      <Link
        to={featurePath(feature.slug)}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white p-6 shadow-[0_10px_30px_-22px_rgba(7,28,53,0.4)] transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-[0_22px_44px_-22px_rgba(7,88,199,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
      >
        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-sky transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
        <div className="flex items-start gap-4">
          <span className="brand-icon-tile shrink-0 transition-colors group-hover:bg-brand-blue group-hover:text-white">
            <Icon className="h-6 w-6" aria-hidden />
          </span>
          <div className="min-w-0">
            <h4 className="text-lg font-semibold leading-snug text-brand-navy group-hover:text-brand-blue">{feature.title}</h4>
            <p className="mt-1.5 text-[15px] leading-relaxed text-brand-muted">{feature.text}</p>
          </div>
        </div>
        <ul className={cn("mt-5 flex-1 content-start gap-x-6 gap-y-2 border-t border-brand-divider pt-4", wide ? cn("grid sm:grid-cols-2", detailed && "gap-y-4") : "space-y-2")}>
          {feature.capabilities.slice(0, wide && !span ? 4 : 2).map((c) => (
            <li key={c.title} className="flex items-start gap-2 text-[14px] font-medium text-brand-ink">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-sky/15 text-brand-blue">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              {detailed ? (
                <span>
                  <span className="block font-semibold text-brand-navy">{c.title}</span>
                  <span className="mt-0.5 block font-normal leading-relaxed text-brand-muted">{c.text}</span>
                </span>
              ) : (
                c.title
              )}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </Link>
    </motion.li>
  )
}

function DirectoryGroup({ group, flip }: { group: FeatureGroup; flip: boolean }) {
  const Icon = group.icon
  const features = featuresOf(group)
  const twoCol = features.length >= 4
  return (
    <section id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Group visual */}
        <motion.div {...reveal} className={cn("lg:col-span-5", flip && "lg:order-last")}>
          <div className="relative overflow-hidden rounded-[24px] bg-brand-navy text-white shadow-[0_24px_60px_-34px_rgba(7,28,53,0.6)] lg:sticky lg:top-28">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/45 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
            <div className="relative p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-brand-sky ring-1 ring-white/15">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-orange">{group.tab}</span>
              </div>
              <h3 id={`${group.id}-heading`} className="mt-4 text-[26px] font-extrabold leading-tight md:text-[30px]">
                {group.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">{group.intro}</p>
            </div>
            <div className="relative flex items-end justify-center px-6 pb-6 sm:px-10">
              <img
                src={group.image}
                alt={group.imageAlt}
                width={1000}
                height={1000}
                loading="lazy"
                className="w-full max-w-[380px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
              />
            </div>
            <div className="relative flex items-center justify-between border-t border-white/40 px-6 py-4 text-[14px] sm:px-8">
              <span className="text-white/70">
                <span className="text-xl font-extrabold text-white">{features.length}</span> features in this group
              </span>
              <Link to={featurePath(features[0].slug)} className="inline-flex items-center gap-1.5 font-semibold text-brand-sky hover:text-white">
                Start here
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Feature cards */}
        <ul className={cn("grid gap-5 lg:col-span-7", twoCol ? "content-start sm:grid-cols-2" : "lg:auto-rows-fr")}>
          {features.map((f, i) => (
            <DirectoryCard
              key={f.slug}
              feature={f}
              index={i}
              span={twoCol && features.length % 2 === 1 && i === features.length - 1}
              wide={!twoCol || (features.length % 2 === 1 && i === features.length - 1)}
              detailed={features.length <= 2}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

function FeatureDirectory() {
  return (
    <>
      {/* Jump links to each group */}
      <nav aria-label="Feature groups" className="no-scrollbar -mx-4 mb-12 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {FEATURE_GROUPS.map((g) => {
          const Icon = g.icon
          return (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-2 text-[14px] font-semibold text-brand-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              <Icon className="h-4 w-4 text-brand-blue" aria-hidden />
              {g.tab}
              <span className="rounded-full bg-brand-soft px-1.5 text-[12px] text-brand-muted">{g.features.length}</span>
            </a>
          )
        })}
      </nav>

      <div className="space-y-16 lg:space-y-24">
        {FEATURE_GROUPS.map((g, i) => (
          <DirectoryGroup key={g.id} group={g} flip={i % 2 === 1} />
        ))}
      </div>
    </>
  )
}

export function PosFeaturesSection({
  layout = "tabs",
  showHeader = true,
}: {
  layout?: "tabs" | "directory"
  showHeader?: boolean
}) {
  return (
    <section className="brand-section bg-brand-soft font-inter">
      <div className="brand-container">
        {showHeader && (
          <SectionHeader
            eyebrow="POS & Software Features"
            title={
              <>
                Everything You Need to <span className="text-brand-blue">Run a Smarter Store</span>
              </>
            }
            description={`${TOTAL_FEATURES} features across checkout, inventory, customers, staff, reporting and multi-store management, all in one cloud POS built for retail.`}
          />
        )}

        {layout === "tabs" ? <FeatureTabs /> : <FeatureDirectory />}
      </div>
    </section>
  )
}
