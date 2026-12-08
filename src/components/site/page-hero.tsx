import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Calendar, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ctaButton, onDarkButton } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/**
 * Navy page header used by every menu page. Matches the landing hero
 * (navy + blended real POS photo) at a shorter height, with breadcrumbs.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  secondaryAction,
  visual,
  image = "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?fm=jpg&q=70&w=2400&ixlib=rb-4.1.0",
}: {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  breadcrumb: string
  secondaryAction?: { label: string; to: string }
  /** Optional right-hand visual (mockup, product photos). */
  visual?: ReactNode
  image?: string
}) {
  return (
    <section className="relative overflow-hidden bg-brand-navy pt-20 text-white">
      <div aria-hidden="true" className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover object-center opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#071C35_0%,rgba(7,28,53,0.94)_40%,rgba(7,28,53,0.75)_75%,rgba(7,28,53,0.6)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_420px_at_85%_30%,rgba(7,88,199,0.45),transparent_70%)]" />
      </div>

      <div
        className={cn(
          "brand-container relative grid grid-cols-1 items-center gap-10 py-12 md:py-16 lg:py-20",
          visual && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12",
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={cn(!visual && "max-w-3xl")}
        >
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-white/70">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span aria-current="page" className="font-medium text-white">
              {breadcrumb}
            </span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky/60 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-brand-sky" />
            {eyebrow}
          </span>

          <h1 className="mt-5 text-[32px] font-extrabold leading-[1.1] tracking-tight [text-wrap:balance] sm:text-[40px] xl:text-[52px]">
            {title}
          </h1>

          <p className="mt-5 max-w-[620px] text-base leading-[1.5] text-white/85 md:text-lg">{description}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className={ctaButton}>
              <Link to="/demo">
                <Calendar className="h-5 w-5" />
                Book a Free Demo
              </Link>
            </Button>
            {secondaryAction && (
              <Button asChild className={onDarkButton}>
                <Link to={secondaryAction.to}>
                  {secondaryAction.label}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            )}
          </div>
        </motion.div>

        {visual && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            {visual}
          </motion.div>
        )}
      </div>
    </section>
  )
}
