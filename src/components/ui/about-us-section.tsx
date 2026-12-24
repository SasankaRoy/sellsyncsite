import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Boxes,
  Calendar,
  Cloud,
  GraduationCap,
  Headset,
  LayoutGrid,
  RefreshCw,
  Store,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { gradientCtaButton, reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

const PILLARS = [
  { icon: Cloud, title: "Cloud-Based & Secure", text: "Your data is protected and available on every device, wherever you are." },
  { icon: Store, title: "Built for Retail", text: "Designed around the daily work of real stores, from checkout to back office." },
  { icon: RefreshCw, title: "Always Improving", text: "New features and updates arrive automatically, with no extra effort." },
  { icon: Headset, title: "Real Human Support", text: "A team that sets you up, trains your staff and answers when you need help." },
]

const FACTS = [
  { icon: LayoutGrid, value: "18+", label: "Built-in POS & software features" },
  { icon: Store, value: "1000+", label: "Retail stores served" },
  { icon: Boxes, value: "1", label: "Platform for software and hardware" },
  { icon: GraduationCap, value: "Day 1", label: "Hands-on setup and staff training" },
]

/**
 * "About SellSync" block, used on the landing page and the About page.
 * Kept at id="about-section" so old "/#about-section" links still land here.
 */
export default function AboutUsSection({ showLearnMore = true, className }: { showLearnMore?: boolean; className?: string }) {
  return (
    <section id="about-section" className={cn("brand-section scroll-mt-20 overflow-x-clip bg-brand-soft font-inter text-brand-ink", className)}>
      <div className="brand-container">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* Copy */}
          <motion.div {...reveal}>
            <span className="brand-eyebrow">About SellSync</span>
            <h2 className="mt-4 text-[32px] font-extrabold leading-[1.12] tracking-tight text-brand-navy md:text-[44px]">
              Technology That Helps Independent Retailers <span className="text-brand-blue">Thrive</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-ink md:text-[19px]">
              SellSync is a modern retail technology company. We build the cloud POS software and hardware that help store owners run
              smarter, sell more and grow faster.
            </p>
            <p className="mt-3 text-base leading-relaxed text-brand-muted md:text-[17px]">
              Checkout, inventory, customers, staff and reports all live in one connected system, backed by a team that knows
              retail and stays with you long after go-live.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {PILLARS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3.5 rounded-xl border border-brand-line bg-white p-4 shadow-[0_8px_24px_-18px_rgba(7,28,53,0.4)]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold leading-snug text-brand-navy">{title}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-brand-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button asChild className={cn(gradientCtaButton, "h-12 px-6 text-base")}>
                <Link to="/demo">
                  <Calendar className="h-5 w-5" />
                  Book a Free Demo
                </Link>
              </Button>
              {showLearnMore && (
                <Link to="/about" className="inline-flex items-center gap-2 px-1 text-base font-semibold text-brand-blue hover:text-brand-navy">
                  Learn more about us
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              )}
            </div>
          </motion.div>

          {/* Office scene with the SellSync sign */}
          <motion.div {...reveal} className="relative pb-10 sm:pb-0">
            <div aria-hidden className="absolute -right-4 -top-4 h-40 w-40 rounded-[28px] bg-brand-orange/15 sm:-right-6 sm:-top-6" />
            <div aria-hidden className="absolute -bottom-4 -left-4 h-40 w-40 rounded-[28px] bg-brand-blue/10 sm:-bottom-6 sm:-left-6" />
            <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] shadow-[0_30px_60px_-30px_rgba(7,28,53,0.55)]">
              <img
                src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&q=75&w=1400&h=933&fit=crop"
                alt="SellSync office meeting room"
                loading="lazy"
                className="absolute inset-0 h-full w-full -scale-x-100 object-cover"
              />
              {/* Wall sign */}
              <div className="absolute left-[71%] top-[17%] flex h-[31%] w-[27%] items-center justify-center rounded-[4px] bg-white/95 px-[2%] shadow-[0_10px_24px_-8px_rgba(7,28,53,0.45)]">
                <img src="/loaderlogo.png" alt="" loading="lazy" decoding="async" className="w-full" />
              </div>
            </div>

            {/* Floating highlight card */}
            <div className="absolute -bottom-2 left-4 right-4 rounded-2xl bg-brand-navy p-4 text-white shadow-[0_20px_40px_-16px_rgba(7,28,53,0.7)] sm:-bottom-8 sm:left-auto sm:right-8 sm:w-[300px] sm:p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-white">
                  <Zap className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-[15px] font-bold leading-tight">All-in-one retail platform</p>
                  <p className="mt-0.5 text-[13px] text-white/70">POS · Inventory · AI · Reports</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* At a glance */}
        <motion.ul
          {...reveal}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brand-divider bg-brand-divider lg:mt-20 lg:grid-cols-4"
        >
          {FACTS.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex items-center gap-4 bg-white p-5 sm:p-6">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-sky sm:flex">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-[26px] font-extrabold leading-none text-brand-blue md:text-[30px]">{value}</p>
                <p className="mt-1.5 text-[13px] leading-snug text-brand-muted md:text-[14px]">{label}</p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
