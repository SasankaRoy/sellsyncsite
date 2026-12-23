import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  MessageSquare,
  Rocket,
  Settings2,
  ShieldCheck,
  Target,
  Users,
  Wrench,
} from "lucide-react"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { SoftwareHardwareSection } from "@/components/site/solutions-section"
import { reveal } from "@/components/site/brand"
import { INDUSTRY_PAGES, industryPath } from "@/components/site/industries-data"
import AboutUsSection from "@/components/ui/about-us-section"

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Retailers First",
    text: "Every feature starts with a real store owner's problem, not a trend. If it doesn't help you sell, it doesn't ship.",
  },
  {
    icon: Lightbulb,
    title: "Simple by Design",
    text: "Powerful tools should be easy to learn. Cashiers should be ringing up sales on day one, not reading manuals.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Every Day",
    text: "Your register is your business. We build SellSync to keep working through rush hours, long shifts and busy seasons.",
  },
  {
    icon: Users,
    title: "Partners, Not Vendors",
    text: "We set you up, train your team and stay with you as you grow, from your first store to your next one.",
  },
]

const JOURNEY = [
  {
    icon: MessageSquare,
    title: "Consult",
    text: "We learn how your store works, what you sell and where you lose time today.",
  },
  {
    icon: Settings2,
    title: "Set Up",
    text: "We configure your software and hardware with your products, prices and taxes.",
  },
  {
    icon: Rocket,
    title: "Train & Launch",
    text: "Your team learns the system hands-on, so go-live day feels like any other day.",
  },
  {
    icon: Wrench,
    title: "Support & Grow",
    text: "Our team stays on call, and new features arrive automatically as SellSync improves.",
  },
]

export default function AboutPage() {
  return (
    <SiteLayout
      title="About Us"
      description="SellSync is a retail technology company that builds cloud POS software and hardware to help independent store owners run smarter, sell more and grow faster."
    >
      <PageHero
        breadcrumb="About Us"
        eyebrow="About SellSync"
        title={
          <>
            Helping Independent Retailers <span className="text-brand-orange">Sell Smarter.</span>
          </>
        }
        description="SellSync builds the point-of-sale software and hardware that store owners rely on every day, so they can spend less time on admin and more time with their customers."
        secondaryAction={{ label: "Contact Us", to: "/contact" }}
        image="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&q=60&w=1600&ixlib=rb-4.1.0"
      />

      <AboutUsSection showLearnMore={false} />

      {/* Mission & vision */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Our purpose"
            title={
              <>
                Why <span className="text-brand-blue">SellSync</span> Exists
              </>
            }
            description="Independent retailers compete with big chains every day. They deserve technology that is just as powerful, and much easier to use."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Target,
                label: "Our Mission",
                title: "Give every store owner enterprise-level tools without enterprise-level complexity.",
                text: "From the checkout counter to the back office, SellSync brings sales, inventory, customers and staff together in one system that is simple to run.",
                dark: true,
              },
              {
                icon: Eye,
                label: "Our Vision",
                title: "A world where independent retailers make every decision with confidence.",
                text: "Real-time numbers, AI that removes paperwork and tools that grow with the business, so owners can focus on what they do best.",
                dark: false,
              },
            ].map(({ icon: Icon, label, title, text, dark }) => (
              <motion.article
                key={label}
                {...reveal}
                className={
                  dark
                    ? "relative overflow-hidden rounded-[24px] bg-brand-navy p-8 text-white sm:p-10"
                    : "relative overflow-hidden rounded-[24px] border border-brand-line bg-brand-soft p-8 sm:p-10"
                }
              >
                {dark && <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-blue/40 blur-3xl" />}
                <span
                  className={
                    dark
                      ? "relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white"
                      : "relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white"
                  }
                >
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <p className={dark ? "relative mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-brand-sky" : "relative mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-brand-blue"}>
                  {label}
                </p>
                <h3 className={dark ? "relative mt-2 text-2xl font-bold leading-snug md:text-[28px]" : "relative mt-2 text-2xl font-bold leading-snug text-brand-navy md:text-[28px]"}>
                  {title}
                </h3>
                <p className={dark ? "relative mt-4 text-base leading-relaxed text-white/75" : "relative mt-4 text-base leading-relaxed text-brand-muted"}>
                  {text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow="What we believe"
            title="The Values Behind Everything We Build"
            description="These principles guide how we design the product, how we support customers and how we work together."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.06 }}
                className="brand-card flex flex-col p-6 shadow-[0_10px_30px_-20px_rgba(7,28,53,0.35)]"
              >
                <span className="brand-icon-tile">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-navy">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work with you */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="How we work"
            title={
              <>
                With You from <span className="text-brand-blue">Day One</span>
              </>
            }
            description="Switching POS systems can feel daunting. Our team handles the heavy lifting, step by step."
          />
          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden className="absolute left-[12%] right-[12%] top-7 hidden h-0.5 bg-[linear-gradient(90deg,#0758C7,#159FD2)] lg:block" />
            {JOURNEY.map(({ icon: Icon, title, text }, i) => (
              <motion.li key={title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-navy text-brand-sky ring-8 ring-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-4 text-sm font-semibold text-brand-orange-dark">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-brand-navy">{title}</h3>
                <p className="mx-auto mt-2 max-w-[260px] text-[15px] leading-relaxed text-brand-muted">{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <SoftwareHardwareSection />

      {/* Industries */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Who we serve"
            title="Built for the Stores That Keep Communities Running"
            description="Liquor stores, convenience stores, grocers, gas stations and specialty retailers across the United States."
            className="mb-8 md:mb-10"
          />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {INDUSTRY_PAGES.map((ind) => {
              const Icon = ind.icon
              return (
                <li key={ind.slug}>
                  <Link
                    to={industryPath(ind.slug)}
                    className="group block overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_12px_30px_-20px_rgba(7,28,53,0.35)] transition-all hover:-translate-y-1 hover:border-brand-blue/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-brand-soft">
                      <img src={ind.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex items-center justify-between gap-2 p-4">
                      <span className="flex items-center gap-2 text-[15px] font-bold text-brand-navy">
                        <Icon className="hidden h-5 w-5 text-brand-blue sm:block" aria-hidden />
                        {ind.name}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-brand-blue transition-transform group-hover:translate-x-1" aria-hidden />
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <TestimonialsSection className="bg-brand-soft" />

      {/* Join the team */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <motion.div
            {...reveal}
            className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[24px] bg-brand-navy p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
            <div className="relative flex items-start gap-5">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-orange text-white sm:flex">
                <Compass className="h-7 w-7" aria-hidden />
              </span>
              <div>
                <h2 className="text-2xl font-bold md:text-[32px]">Want to build the future of retail with us?</h2>
                <p className="mt-2 max-w-xl text-base text-white/75 md:text-lg">
                  We're always looking for people who care about great software and the businesses that use it.
                </p>
              </div>
            </div>
            <Link
              to="/careers"
              className="relative inline-flex h-12 shrink-0 items-center gap-2 rounded-[10px] bg-white px-6 text-base font-semibold text-brand-navy transition-colors hover:bg-brand-soft"
            >
              View Careers
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </section>

      <FinalCTA className="bg-brand-soft" />
    </SiteLayout>
  )
}
