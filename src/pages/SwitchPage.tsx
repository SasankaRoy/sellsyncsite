import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  BookOpen,
  Check,
  Headphones,
  MonitorSmartphone,
  PlayCircle,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"
import { COMPETITORS } from "@/components/site/compare-data"
import { SwitchingSteps } from "@/components/site/compare-ui"
import { MigrationSection } from "@/components/site/migration-section"

const SETUP: { icon: LucideIcon; title: string; points: string[] }[] = [
  {
    icon: MonitorSmartphone,
    title: "Hardware your way",
    points: [
      "Keep supported scanners, printers and cash drawers you already own",
      "Or choose a ready-to-use SellSync hardware bundle",
      "3-year warranty and lease options on SellSync bundles",
    ],
  },
  {
    icon: Wrench,
    title: "Guided setup",
    points: [
      "Step-by-step setup with our onboarding team",
      "Store settings and user accounts set up with you",
      "On-site setup available on the Enterprise plan",
    ],
  },
  {
    icon: Headphones,
    title: "Training & support",
    points: [
      "Hands-on help to get your team up to speed",
      "Video tutorials and user guides for new staff",
      "24/7 support whenever you need help",
    ],
  },
]

export default function SwitchPage() {
  return (
    <SiteLayout>
      <PageHero
        breadcrumb="Switch to SellSync"
        eyebrow="Switch POS System"
        title={
          <>
            Switch Your POS System <span className="text-brand-orange">Without the Hassle.</span>
          </>
        }
        description="Moving to SellSync is simpler than you think. Our team helps with POS migration, from importing your data to setting up hardware and training your staff."
        secondaryAction={{ label: "Compare POS Systems", to: "/compare" }}
      />

      <MigrationSection className="bg-brand-soft" />

      {/* Setup and training */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Setup & training"
            title="Up and Running, with Help at Every Step"
            description="Choose the setup that suits your store, and get your whole team comfortable with SellSync."
            className="mb-10 md:mb-14"
          />
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
            {SETUP.map((s, i) => (
              <motion.div
                key={s.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className="rounded-2xl border border-brand-line bg-white p-7 shadow-[0_14px_34px_-26px_rgba(7,28,53,0.45)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy text-white">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-navy">{s.title}</h3>
                <ul className="mt-4 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15px] leading-relaxed text-brand-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-brand-orange-dark">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/video-tutorials"
              className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-5 py-2.5 text-[15px] font-semibold text-brand-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              <PlayCircle className="h-4 w-4 text-brand-blue" aria-hidden />
              Video Tutorials
            </Link>
            <Link
              to="/user-guides"
              className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-5 py-2.5 text-[15px] font-semibold text-brand-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              <BookOpen className="h-4 w-4 text-brand-blue" aria-hidden />
              User Guides
            </Link>
          </div>
        </div>
      </section>

      <SwitchingSteps className="bg-brand-soft" />

      {/* Comparisons */}
      <section className="bg-white py-14 md:py-16">
        <div className="brand-container">
          <h2 className="text-center text-xl font-bold text-brand-navy md:text-2xl">Switching From Another POS?</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-[15px] text-brand-muted">
            See how SellSync compares with the system you use today.
          </p>
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3">
            {COMPETITORS.map((c) => (
              <Link
                key={c.slug}
                to={`/compare/${c.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-5 py-2.5 text-[15px] font-semibold text-brand-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                SellSync vs {c.name}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA className="bg-brand-soft" />
    </SiteLayout>
  )
}
