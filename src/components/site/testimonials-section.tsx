import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/**
 * Customer testimonials for the landing page and About page ("Trusted by Retailers Nationwide").
 *
 * Only add real quotes from real customers, with their permission. To show a photo, put the
 * customer's image in public/testimonials/ and set `photo` (e.g. "/testimonials/raj.jpg").
 * Without a photo, the customer's initials are shown instead.
 */

type Testimonial = {
  quote: string
  name: string
  role: string
  /** Optional photo of the customer, used with their permission. */
  photo?: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "SellSync has completely simplified our store operations. The AI invoice scanning is a game changer!",
    name: "Raj S.",
    role: "Liquor Store Owner",
  },
  {
    quote: "Managing our delivery orders and inventory in one system has saved us hours every week.",
    name: "Maria L.",
    role: "Convenience Store Owner",
  },
  {
    quote: "The reports and profit insights help us make better decisions and increase our margins.",
    name: "James K.",
    role: "Grocery Store Owner",
  },
]

function initials(name: string) {
  return name
    .replace(/\./g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("")
}

function Avatar({ name, photo }: { name: string; photo?: string }) {
  if (photo) {
    return (
      <img
        src={photo}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white shadow-[0_0_0_2px_#DCE5EF]"
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0758C7,#071C35)] text-[15px] font-bold tracking-wide text-white ring-2 ring-white shadow-[0_0_0_2px_#DCE5EF]"
    >
      {initials(name)}
    </span>
  )
}

export function TestimonialsSection({ className }: { className?: string }) {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className={cn("brand-section scroll-mt-20 bg-white", className)}
    >
      <div className="brand-container">
        <motion.h2
          {...reveal}
          id="testimonials-title"
          className="mx-auto max-w-3xl text-center text-[30px] font-extrabold leading-tight tracking-tight text-brand-navy md:text-[40px]"
        >
          Trusted by Retailers Nationwide
        </motion.h2>

        <ul className="mx-auto mt-10 grid max-w-[1240px] grid-cols-1 gap-5 md:mt-12 md:grid-cols-3 lg:gap-7">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="relative flex flex-col rounded-2xl border border-brand-line bg-white p-7 shadow-[0_10px_30px_-18px_rgba(7,28,53,0.35)] transition-shadow duration-200 hover:shadow-[0_18px_40px_-18px_rgba(7,88,199,0.4)] lg:p-8"
            >
              <figure className="flex h-full flex-col">
                <blockquote className="text-[19px] font-bold leading-snug text-brand-ink lg:text-[21px]">
                  “{t.quote}”
                </blockquote>

                <div className="mt-auto pt-6">
                  <div className="flex gap-1" role="img" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} aria-hidden="true" className="h-5 w-5 fill-brand-orange text-brand-orange" />
                    ))}
                  </div>
                  <figcaption className="mt-4 flex items-center gap-3.5">
                    <Avatar name={t.name} photo={t.photo} />
                    <span>
                      <span className="block text-[16px] font-bold text-brand-navy">{t.name}</span>
                      <span className="mt-0.5 block text-[15px] text-brand-muted">{t.role}</span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
