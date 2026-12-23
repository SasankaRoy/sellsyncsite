import { motion } from "framer-motion"
import {
  ArrowRight,
  Briefcase,
  Code2,
  FileText,
  Handshake,
  Headset,
  Laptop,
  Mail,
  MapPin,
  Megaphone,
  MessageSquare,
  Palette,
  PartyPopper,
  Rocket,
  Sprout,
  Store,
  Target,
  Users,
  Wrench,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { SUPPORT_EMAIL, gradientCtaButton, reveal } from "@/components/site/brand"

/** Applications go to this inbox. Change it if careers has its own address. */
const CAREERS_EMAIL = SUPPORT_EMAIL

/**
 * Open roles. Add an entry here to list a job; while the list is empty the page
 * shows a "no open roles" message with the general application.
 */
type Role = { title: string; team: string; location: string; type: string; summary: string }
const OPEN_ROLES: Role[] = []

const WHY = [
  {
    icon: Target,
    title: "Work That Matters",
    text: "What you build is used at real checkout counters every day, helping store owners run their business.",
  },
  {
    icon: Rocket,
    title: "Small Team, Big Impact",
    text: "Ideas move quickly from whiteboard to release, and every person shapes the product.",
  },
  {
    icon: Sprout,
    title: "Learn and Grow",
    text: "Work across software, hardware and AI, and take on more responsibility as you grow.",
  },
  {
    icon: Handshake,
    title: "Customer-First Culture",
    text: "We listen to retailers, solve real problems and take pride in support that actually helps.",
  },
]

const TEAMS = [
  { icon: Code2, title: "Engineering", text: "Build the cloud POS, apps and integrations that keep stores running." },
  { icon: Palette, title: "Product & Design", text: "Turn retailer problems into simple, intuitive screens and workflows." },
  { icon: Headset, title: "Customer Success", text: "Onboard, train and support store owners so they get the most from SellSync." },
  { icon: Briefcase, title: "Sales", text: "Help retailers find the right software and hardware for their business." },
  { icon: Wrench, title: "Hardware & Installation", text: "Set up terminals, printers and scanners so stores are ready on day one." },
  { icon: Megaphone, title: "Marketing", text: "Tell the SellSync story and connect with retailers across the country." },
]

const PROCESS = [
  { icon: FileText, title: "Apply", text: "Send us your resume and a few lines about what you'd like to work on." },
  { icon: MessageSquare, title: "Intro Call", text: "A friendly conversation to learn about you and answer your questions." },
  { icon: Laptop, title: "Skills Conversation", text: "A practical discussion or task related to the role, with the team you'd join." },
  { icon: PartyPopper, title: "Offer", text: "If it's a great fit on both sides, we'll make you an offer and plan your start." },
]

const applyHref = (role?: string) => {
  const subject = role ? `Application: ${role}` : "General application"
  const body = `Hi SellSync team,\n\nI'd like to apply${role ? ` for the ${role} role` : ""}.\n\nName:\nPhone:\nLinkedIn or portfolio:\n\nA little about me:\n\n(Please attach your resume.)`
  return `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function CareersPage() {
  return (
    <SiteLayout
      title="Careers"
      description="Join SellSync and help build the cloud POS software and hardware that independent retailers rely on every day."
    >
      <PageHero
        breadcrumb="Careers"
        eyebrow="Careers"
        title={
          <>
            Build the Future of Retail <span className="text-brand-orange">With Us.</span>
          </>
        }
        description="SellSync helps independent store owners compete and grow. Join a team that builds software, hardware and AI used at real checkout counters every day."
        showActions={false}
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&q=60&w=1600"
      />

      {/* Why SellSync */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Why SellSync"
            title={
              <>
                A Place to Do the <span className="text-brand-blue">Best Work of Your Career</span>
              </>
            }
            description="We're a focused team with a clear mission: give independent retailers technology that is powerful, reliable and easy to use."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(({ icon: Icon, title, text }, i) => (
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

      {/* Teams */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Our teams"
            title="Find Where You Fit"
            description="From code to customer calls, every team plays a part in helping retailers succeed."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAMS.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                {...reveal}
                transition={{ ...reveal.transition, delay: (i % 3) * 0.06 }}
                className="group flex items-start gap-4 rounded-2xl border border-brand-line bg-white p-6 transition-colors hover:border-brand-blue/40 hover:bg-brand-soft/60"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-sky">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-brand-navy">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-brand-muted">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Open roles */}
      <section id="open-roles" className="brand-section scroll-mt-20 bg-brand-soft">
        <div className="brand-container">
          <SectionHeader eyebrow="Open positions" title="Current Openings" className="mb-8 md:mb-10" />

          {OPEN_ROLES.length > 0 ? (
            <ul className="mx-auto max-w-4xl space-y-4">
              {OPEN_ROLES.map((role) => (
                <motion.li
                  key={role.title}
                  {...reveal}
                  className="flex flex-col gap-4 rounded-2xl border border-brand-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-brand-navy">{role.title}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-brand-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4" aria-hidden />
                        {role.team}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" aria-hidden />
                        {role.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-4 w-4" aria-hidden />
                        {role.type}
                      </span>
                    </p>
                    <p className="mt-2 text-[15px] text-brand-muted">{role.summary}</p>
                  </div>
                  <a
                    href={applyHref(role.title)}
                    className="inline-flex shrink-0 items-center gap-2 self-start font-semibold text-brand-blue hover:text-brand-navy sm:self-center"
                  >
                    Apply now
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </motion.li>
              ))}
            </ul>
          ) : (
            <motion.div
              {...reveal}
              className="mx-auto flex max-w-3xl flex-col items-center rounded-2xl border border-dashed border-brand-line bg-white px-6 py-10 text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                <Store className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-brand-navy">No open positions right now</h3>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-brand-muted">
                We don't have any roles listed at the moment, but we're always happy to hear from talented people. Send us a
                general application and we'll reach out when something fits.
              </p>
              <a
                href={applyHref()}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-navy"
              >
                Send a general application
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </motion.div>
          )}
        </div>
      </section>

      {/* Hiring process */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Hiring process"
            title={
              <>
                Simple, Transparent and <span className="text-brand-blue">Respectful of Your Time</span>
              </>
            }
            description="Here's what to expect after you apply."
          />
          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden className="absolute left-[12%] right-[12%] top-7 hidden h-0.5 bg-[linear-gradient(90deg,#0758C7,#159FD2)] lg:block" />
            {PROCESS.map(({ icon: Icon, title, text }, i) => (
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

      {/* General application */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <motion.div
            {...reveal}
            className="relative overflow-hidden rounded-[24px] bg-brand-navy p-8 text-white sm:p-12"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky/60 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em]">
                  <Briefcase className="h-4 w-4 text-brand-sky" aria-hidden />
                  General application
                </span>
                <h2 className="mt-4 text-[28px] font-bold leading-tight md:text-[36px]">Don't see the right role?</h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                  Tell us about yourself and the kind of work you love. We read every application and will get in touch when
                  there's a good match.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <Button asChild className={`${gradientCtaButton} h-12 px-6 text-base`}>
                  <a href={applyHref()}>
                    <Mail className="h-5 w-5" />
                    Send Your Resume
                  </a>
                </Button>
                <p className="text-sm text-white/60">
                  Or email us at{" "}
                  <a href={`mailto:${CAREERS_EMAIL}`} className="font-medium text-white underline-offset-4 hover:underline">
                    {CAREERS_EMAIL}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  )
}
