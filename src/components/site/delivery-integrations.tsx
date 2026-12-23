import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Boxes, ClipboardList, RefreshCw, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/site/section-header"
import { ctaButton, reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/**
 * Delivery and marketplace platforms SellSync works with.
 * logo: path to an approved logo file (e.g. "/integrations/doordash.svg"). Until one is
 * added, the platform's name is shown in its brand colour instead.
 */
const PLATFORMS: { name: string; type: string; color: string; logo?: string }[] = [
  { name: "DoorDash", type: "Delivery marketplace", color: "#FF3008" },
  { name: "Uber Eats", type: "Delivery marketplace", color: "#06C167" },
  { name: "Instacart", type: "Grocery & retail delivery", color: "#0AAD0A" },
  { name: "Grubhub", type: "Delivery marketplace", color: "#FF8000" },
]

const BENEFITS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardList, title: "Every order in one place", text: "Delivery orders arrive alongside your in-store sales, so nothing gets missed." },
  { icon: RefreshCw, title: "Products and prices in sync", text: "Manage your catalog once in SellSync instead of updating each app by hand." },
  { icon: Boxes, title: "Stock that stays accurate", text: "Inventory reflects delivery sales too, so you don't sell what's not on the shelf." },
]

function PlatformTile({ platform, index }: { platform: (typeof PLATFORMS)[number]; index: number }) {
  return (
    <motion.li
      {...reveal}
      transition={{ ...reveal.transition, delay: index * 0.06 }}
      className="flex min-h-[132px] flex-col items-center justify-center rounded-2xl bg-white p-5 text-center shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)]"
    >
      {platform.logo ? (
        <img src={platform.logo} alt={platform.name} loading="lazy" className="h-9 w-auto max-w-[150px] object-contain" />
      ) : (
        <span className="text-2xl font-extrabold tracking-tight sm:text-[26px]" style={{ color: platform.color }}>
          {platform.name}
        </span>
      )}
      <span className="mt-2 text-[13px] font-medium text-brand-muted">{platform.type}</span>
    </motion.li>
  )
}

export function DeliveryIntegrationsSection({ className }: { className?: string }) {
  return (
    <section
      id="delivery-integrations"
      aria-labelledby="delivery-integrations-heading"
      className={cn("brand-section scroll-mt-20 relative overflow-hidden bg-brand-navy text-white", className)}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_380px_at_85%_20%,rgba(21,159,210,0.22),transparent_70%)]" />
      <div className="brand-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Delivery & marketplace integrations"
              title={
                <span id="delivery-integrations-heading" className="text-white">
                  Sell on the Delivery Apps <span className="text-brand-orange">Your Customers Already Use.</span>
                </span>
              }
              description={
                <span className="text-white/80">
                  SellSync works with DoorDash, Uber Eats, Instacart and Grubhub, so online orders run through the same system
                  as your counter.
                </span>
              }
              className="mx-0 mb-8 max-w-none text-left md:mb-10 [&_.brand-lead]:mx-0"
            />

            <ul className="space-y-5">
              {BENEFITS.map((b, i) => (
                <motion.li key={b.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-sky ring-1 ring-white/15">
                    <b.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{b.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-white/75">{b.text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <Button asChild className={cn(ctaButton, "mt-9 w-full sm:w-auto")}>
              <Link to="/demo">
                Ask About Delivery Integrations <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Button>
          </div>

          {/* Platforms around a SellSync hub */}
          <div className="relative">
            <ul aria-label="Supported delivery and marketplace platforms" className="grid grid-cols-2 gap-4 sm:gap-6">
              {PLATFORMS.map((p, i) => (
                <PlatformTile key={p.name} platform={p} index={i} />
              ))}
            </ul>
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-navy ring-[6px] ring-brand-sky/40 sm:flex"
            >
              <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white p-1.5">
                <img src="/FullLogo2-BHrAzKAZ.webp" alt="" className="h-full w-full object-contain" />
              </span>
            </div>
            <p className="mt-6 text-center text-[12px] leading-relaxed text-white/60">
              DoorDash, Uber Eats, Instacart and Grubhub are trademarks of their respective owners. Availability can vary by
              location and requires an account with each platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
