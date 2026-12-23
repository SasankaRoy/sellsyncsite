import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  CircleHelp,
  ClipboardCheck,
  Cpu,
  Headset,
  Info,
  Lightbulb,
  ListChecks,
  Package,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/**
 * User guides: how to set up SellSync hardware and use the POS day to day.
 * Steps refer to the main menus of the SellSync admin (Dashboard, Sales, Inventory,
 * Reports, Users, Settings). Update the wording if menu names change.
 */

type Guide = { title: string; steps: string[]; tip?: string }
type Section = { id: string; icon: LucideIcon; title: string; intro: string }

const SECTIONS: Section[] = [
  { id: "getting-started", icon: Rocket, title: "Getting Started", intro: "Everything you need before your first sale." },
  { id: "hardware-setup", icon: Cpu, title: "Hardware Setup", intro: "Connect your terminal, printers, scanners and cash drawer." },
  { id: "daily-operations", icon: CalendarCheck, title: "Daily Operations", intro: "Open the store, sell, handle returns and close the day." },
  { id: "products-inventory", icon: Package, title: "Products & Inventory", intro: "Add products, receive stock and keep counts accurate." },
  { id: "team-security", icon: ShieldCheck, title: "Team & Security", intro: "Add employees and control what each person can do." },
  { id: "reports", icon: BarChart3, title: "Reports & Insights", intro: "Find the numbers that matter for your business." },
  { id: "troubleshooting", icon: Wrench, title: "Troubleshooting", intro: "Quick fixes for the most common issues." },
]

const CHECKLIST = [
  "Your SellSync account login (sent by our team during onboarding)",
  "A SellSync POS terminal or supported device for each checkout counter",
  "A reliable internet connection (offline mode covers short outages)",
  "Your product list, ideally as a spreadsheet, if you are switching from another system",
  "Your sales tax rates and the payment methods you accept",
]

const FIRST_STEPS: Guide[] = [
  {
    title: "Sign in for the first time",
    steps: [
      "Turn on your SellSync terminal and open SellSync.",
      "Enter the email and password from your welcome email.",
      "Choose your store location if you have more than one.",
      "Change your temporary password when prompted.",
    ],
  },
  {
    title: "Set up your store",
    steps: [
      "Open Settings and add your store name, address and phone number. These appear on receipts.",
      "Open Taxes and enter the sales tax rates you charge.",
      "Choose the payment methods you accept, such as card and cash.",
      "Add your logo so receipts and screens show your brand.",
    ],
    tip: "Our onboarding team can complete this setup with you. Just ask during your onboarding call.",
  },
]

const HARDWARE: { name: string; image: string; steps: string[]; tip?: string }[] = [
  {
    name: "POS Terminal",
    image: "/hardware/sellsync-pos-terminal-dashboard.webp",
    steps: [
      "Place the terminal on a stable, dry counter near a power outlet.",
      "Connect the power adapter and, if you use wired internet, the network cable.",
      "Turn the terminal on and connect to Wi-Fi if you are not using a cable.",
      "Sign in to SellSync and confirm the customer-facing display turns on.",
    ],
    tip: "A wired network connection is the most reliable option for busy counters.",
  },
  {
    name: "Receipt Printer",
    image: "/hardware/thermal-receipt-printer-cutout.webp",
    steps: [
      "Connect the printer to the terminal with the USB or network cable provided.",
      "Load the thermal paper roll with the shiny side facing the print head.",
      "Turn the printer on and select it under Settings as your receipt printer.",
      "Print a test receipt to confirm everything works.",
    ],
  },
  {
    name: "Barcode Scanner",
    image: "/hardware/wireless-barcode-scanner-cutout.webp",
    steps: [
      "For a corded scanner, plug it into a USB port on the terminal.",
      "For a wireless scanner, plug the receiver into USB or pair it following the quick-start card.",
      "Open the checkout screen and scan any product barcode.",
      "The item should appear in the cart. If not, see Troubleshooting below.",
    ],
  },
  {
    name: "Cash Drawer",
    image: "/hardware/cash-drawer.webp",
    steps: [
      "Connect the cash drawer to the receipt printer with the RJ-12 cable.",
      "Place the drawer under the counter so it opens freely.",
      "Enable the cash drawer under Settings.",
      "Complete a test cash sale: the drawer should open automatically.",
    ],
    tip: "Keep the drawer keys in a safe place. They open the drawer if the power is out.",
  },
  {
    name: "Label Printer",
    image: "/hardware/zebra-zd411-label-printer.webp",
    steps: [
      "Connect the label printer to your terminal or computer with USB.",
      "Load the label roll and close the cover until it clicks.",
      "Select the label printer in Settings.",
      "Open a product in Inventory and print a test barcode label.",
    ],
  },
]

const DAILY: Guide[] = [
  {
    title: "Opening the store",
    steps: [
      "Clock in on the terminal with your employee login.",
      "Count the starting cash and enter it when SellSync asks for the opening amount.",
      "Check that the receipt printer has paper and the scanner is connected.",
    ],
  },
  {
    title: "Ringing up a sale",
    steps: [
      "Scan each item, tap a shortcut, or search by name.",
      "Change quantities or remove items in the cart if needed.",
      "Add the customer to the sale to give loyalty points.",
      "Tap Pay, choose card, cash or split, and complete the payment.",
      "Print or skip the receipt.",
    ],
    tip: "Promotions and mix-and-match deals are applied automatically, so there is nothing to enter.",
  },
  {
    title: "Age-restricted sales",
    steps: [
      "When an alcohol, tobacco or vape item is scanned, SellSync asks you to check ID.",
      "Check the customer's ID and confirm their age on screen.",
      "If the customer cannot show valid ID, remove the item from the cart.",
    ],
  },
  {
    title: "Returns and refunds",
    steps: [
      "Open the original sale from the receipt or sales history.",
      "Select the items being returned.",
      "Choose the refund method and complete the return.",
      "Returned items go back into stock automatically.",
    ],
    tip: "Refunds may need a manager, depending on the employee permissions you set.",
  },
  {
    title: "Closing the day",
    steps: [
      "Count the cash in the drawer and enter the total.",
      "Review any difference between expected and counted cash.",
      "Open the end-of-day report to check sales and payments.",
      "Clock out.",
    ],
  },
]

const PRODUCTS: Guide[] = [
  {
    title: "Add a product",
    steps: [
      "Open Inventory and choose to add a new item.",
      "Enter the name, barcode, category, cost and selling price.",
      "Enter the quantity you have in stock.",
      "Mark the item as age-restricted if it is alcohol, tobacco or vape.",
    ],
  },
  {
    title: "Receive a delivery with AI invoice scanning",
    steps: [
      "Upload a photo or file of the vendor invoice.",
      "Review the items, quantities and costs SellSync found.",
      "Fix any line that was not matched to a product.",
      "Approve the invoice. Your stock and costs update instantly.",
    ],
  },
  {
    title: "Reorder low-stock items",
    steps: [
      "Set a reorder level for the products you never want to run out of.",
      "Check low-stock alerts in Inventory.",
      "Create a purchase order for the vendor and receive it when it arrives.",
    ],
  },
]

const TEAM: Guide[] = [
  {
    title: "Add an employee",
    steps: [
      "Open Users and add a new employee.",
      "Enter their name and create their login.",
      "Assign a role such as cashier, supervisor or manager.",
    ],
  },
  {
    title: "Set permissions",
    steps: [
      "Choose which roles can give discounts, process refunds or open the cash drawer.",
      "Limit access to reports and settings to managers.",
      "Review roles whenever someone changes position.",
    ],
    tip: "Give every employee their own login. Shared logins make it impossible to know who did what.",
  },
]

const REPORTS: Guide[] = [
  {
    title: "Find the right report",
    steps: [
      "Open the Dashboard for today's sales, orders and trends at a glance.",
      "Open Reports for sales, profit and inventory by date range.",
      "Filter by store, category or employee to drill down.",
      "Export a report when you need to share it with your accountant.",
    ],
  },
]

const TROUBLESHOOTING = [
  {
    q: "The receipt printer isn't printing",
    a: "Check that the printer is on, has paper (shiny side facing the print head) and the cover is closed. Make sure it is selected in Settings, then print a test receipt.",
  },
  {
    q: "The barcode scanner isn't adding items",
    a: "Make sure the checkout screen is open and active. Reconnect the scanner's USB cable or receiver, and charge wireless scanners. If one product won't scan, check that its barcode is saved in Inventory.",
  },
  {
    q: "The internet is down",
    a: "Keep selling: SellSync's offline mode continues checkout and syncs your sales when the connection returns. Restart your router if the outage lasts more than a few minutes.",
  },
  {
    q: "The cash drawer won't open",
    a: "Check the RJ-12 cable between the drawer and the receipt printer, and that the printer is on. In a power outage, use the drawer key.",
  },
  {
    q: "I forgot my password",
    a: "Use “Forgot password” on the sign-in screen, or ask your store manager to reset your login in Users.",
  },
]

/* ------------------------------ Building blocks ------------------------------ */

function GuideCard({ guide }: { guide: Guide }) {
  return (
    <motion.div {...reveal} className="rounded-2xl border border-brand-line bg-white p-6 shadow-[0_10px_30px_-24px_rgba(7,28,53,0.45)] sm:p-7">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-brand-navy">
        <ListChecks className="h-5 w-5 text-brand-blue" aria-hidden />
        {guide.title}
      </h3>
      <ol className="mt-4 space-y-3">
        {guide.steps.map((step, i) => (
          <li key={step} className="flex items-start gap-3 text-[15px] leading-relaxed text-brand-ink">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[12px] font-bold text-white">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      {guide.tip && <Tip>{guide.tip}</Tip>}
    </motion.div>
  )
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 flex items-start gap-3 rounded-xl border border-brand-sky/30 bg-brand-sky/10 p-4 text-[14px] leading-relaxed text-brand-ink">
      <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-brand-sky" aria-hidden />
      <span>
        <span className="font-semibold text-brand-navy">Tip: </span>
        {children}
      </span>
    </p>
  )
}

function GuideSection({ section, children }: { section: Section; children: ReactNode }) {
  const Icon = section.icon
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
      <div className="mb-6 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-sky">
          <Icon className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <h2 id={`${section.id}-title`} className="text-[26px] font-extrabold leading-tight text-brand-navy md:text-[30px]">
            {section.title}
          </h2>
          <p className="mt-1 text-[15px] text-brand-muted md:text-base">{section.intro}</p>
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  )
}

/** Highlights the table-of-contents entry for the section in view. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-120px 0px -60% 0px" },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const SECTION_IDS = SECTIONS.map((s) => s.id)
const section = (id: string) => SECTIONS.find((s) => s.id === id)!

export default function UserGuidesPage() {
  const active = useActiveSection(SECTION_IDS)

  return (
    <SiteLayout
      title="User Guides"
      description="Step-by-step SellSync guides: hardware setup, daily POS operations, products and inventory, employees, reports and troubleshooting."
    >
      <PageHero
        breadcrumb="User Guides"
        eyebrow="Resources"
        title={
          <>
            SellSync <span className="text-brand-orange">User Guides.</span>
          </>
        }
        description="Step-by-step instructions for setting up your hardware, running your store every day and getting the most out of SellSync."
        showActions={false}
        image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&q=60&w=1600"
      />

      {/* Quick links */}
      <section className="bg-brand-soft pb-4 pt-12 md:pt-16">
        <div className="brand-container">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {SECTIONS.filter((s) => s.id !== "reports" && s.id !== "team-security" && s.id !== "products-inventory").map((s) => {
              const Icon = s.icon
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex h-full flex-col rounded-2xl border border-brand-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-brand-blue/40"
                  >
                    <span className="brand-icon-tile">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="mt-3 text-[16px] font-semibold text-brand-navy group-hover:text-brand-blue">{s.title}</span>
                    <span className="mt-1 text-[14px] leading-snug text-brand-muted">{s.intro}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <div className="bg-brand-soft">
        <div className="brand-container grid grid-cols-[minmax(0,1fr)] gap-10 py-12 md:py-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {/* Table of contents */}
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Guide sections" className="rounded-2xl border border-brand-line bg-white p-4">
              <p className="flex items-center gap-2 px-2 pb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-muted">
                <BookOpen className="h-4 w-4" aria-hidden />
                On this page
              </p>
              <ul className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
                {SECTIONS.map((s) => {
                  const Icon = s.icon
                  const isActive = active === s.id
                  return (
                    <li key={s.id} className="shrink-0">
                      <a
                        href={`#${s.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium transition-colors",
                          isActive ? "bg-brand-navy text-white" : "text-brand-ink hover:bg-brand-soft hover:text-brand-blue",
                        )}
                      >
                        <Icon className={cn("h-4 w-4", isActive ? "text-brand-sky" : "text-brand-blue")} aria-hidden />
                        {s.title}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <Link
              to="/contact"
              className="mt-4 hidden items-center gap-3 rounded-2xl bg-brand-navy p-4 text-white transition-colors hover:bg-brand-navy-2 lg:flex"
            >
              <Headset className="h-5 w-5 text-brand-sky" aria-hidden />
              <span className="text-[14px] font-semibold">Need help? Contact support</span>
            </Link>
          </aside>

          {/* Guides */}
          <div className="min-w-0 space-y-16">
            <GuideSection section={section("getting-started")}>
              <motion.div {...reveal} className="rounded-2xl border border-brand-line bg-white p-6 sm:p-7">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-brand-navy">
                  <ClipboardCheck className="h-5 w-5 text-brand-blue" aria-hidden />
                  Before you begin
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-3 rounded-xl bg-brand-soft p-3 text-[14px] leading-relaxed text-brand-ink">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
              {FIRST_STEPS.map((g) => (
                <GuideCard key={g.title} guide={g} />
              ))}
            </GuideSection>

            <GuideSection section={section("hardware-setup")}>
              <div className="grid gap-5 md:grid-cols-2">
                {HARDWARE.map((h) => (
                  <motion.article
                    key={h.name}
                    {...reveal}
                    className="flex flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_10px_30px_-24px_rgba(7,28,53,0.45)]"
                  >
                    <div className="flex h-44 items-center justify-center bg-[linear-gradient(180deg,#F5F8FC,#FFFFFF)] p-4">
                      <img src={h.image} alt={`SellSync ${h.name.toLowerCase()}`} loading="lazy" className="max-h-full max-w-[70%] object-contain" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-semibold text-brand-navy">{h.name}</h3>
                      <ol className="mt-3 space-y-2.5">
                        {h.steps.map((step, i) => (
                          <li key={step} className="flex items-start gap-3 text-[14px] leading-relaxed text-brand-ink">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[11px] font-bold text-white">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                      {h.tip && <Tip>{h.tip}</Tip>}
                    </div>
                  </motion.article>
                ))}
              </div>
              <p className="flex items-start gap-3 rounded-xl border border-brand-line bg-white p-4 text-[14px] leading-relaxed text-brand-muted">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden />
                Hardware ordered from SellSync comes ready to connect. Your exact cables and ports may vary by model; follow the
                quick-start card in the box, or ask our team to set it up with you.
              </p>
            </GuideSection>

            <GuideSection section={section("daily-operations")}>
              {DAILY.map((g) => (
                <GuideCard key={g.title} guide={g} />
              ))}
            </GuideSection>

            <GuideSection section={section("products-inventory")}>
              {PRODUCTS.map((g) => (
                <GuideCard key={g.title} guide={g} />
              ))}
            </GuideSection>

            <GuideSection section={section("team-security")}>
              {TEAM.map((g) => (
                <GuideCard key={g.title} guide={g} />
              ))}
            </GuideSection>

            <GuideSection section={section("reports")}>
              {REPORTS.map((g) => (
                <GuideCard key={g.title} guide={g} />
              ))}
            </GuideSection>

            <GuideSection section={section("troubleshooting")}>
              <ul className="space-y-4">
                {TROUBLESHOOTING.map((t) => (
                  <motion.li key={t.q} {...reveal} className="rounded-2xl border border-brand-line bg-white p-6">
                    <h3 className="flex items-start gap-2.5 text-[17px] font-semibold text-brand-navy">
                      <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange-dark" aria-hidden />
                      {t.q}
                    </h3>
                    <p className="mt-2 pl-[30px] text-[15px] leading-relaxed text-brand-muted">{t.a}</p>
                  </motion.li>
                ))}
              </ul>
            </GuideSection>
          </div>
        </div>
      </div>

      {/* More help */}
      <section className="brand-section bg-white">
        <div className="brand-container">
          <motion.div {...reveal} className="grid gap-5 md:grid-cols-3">
            {[
              { icon: CircleHelp, title: "Help Center", text: "Answers to the most common questions.", to: "/faq", cta: "Browse FAQs" },
              { icon: PlayCircle, title: "Video Tutorials", text: "Watch SellSync in action, step by step.", to: "/video-tutorials", cta: "Watch videos" },
              { icon: Headset, title: "Talk to Support", text: "Our team is here to help you get set up.", to: "/contact", cta: "Contact us" },
            ].map(({ icon: Icon, title, text, to, cta }) => (
              <Link
                key={title}
                to={to}
                className="group flex items-start gap-4 rounded-2xl border border-brand-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-[0_20px_40px_-24px_rgba(7,88,199,0.4)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange-dark">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-brand-navy">{title}</h3>
                  <p className="mt-1 text-[15px] text-brand-muted">{text}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue">
                    {cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  )
}
