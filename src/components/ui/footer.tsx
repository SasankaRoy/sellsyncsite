import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

type FooterLink = { label: string; to: string; external?: boolean }

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Solutions",
    links: [
      { label: "POS & Checkout", to: "/features#pos-checkout" },
      { label: "Inventory Management", to: "/features/real-time-inventory" },
      { label: "AI Invoice Scanning", to: "/features/ai-invoice-scanning" },
      { label: "Loyalty & Rewards", to: "/features/loyalty-rewards" },
      { label: "Reporting & Analytics", to: "/features/sales-profit-analytics" },
    ],
  },
  {
    title: "Company",
    links: [
      // Plain anchor so the browser scrolls to the section on the home page.
      { label: "About Us", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog & Resources", to: "/blog" },
      { label: "Help Center", to: "/faq" },
      { label: "Video Tutorials", to: "/video-tutorials" },
      { label: "User Guides", to: "/user-guides" },
      { label: "What's New", to: "/whats-new" },
      { label: "Compare POS Systems", to: "/compare" },
      { label: "Switch to SellSync", to: "/switch" },
    ],
  },
]

const SOCIALS = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
]

const linkClass = "text-[15px] text-white/80 transition-colors hover:text-white"

function FooterLogo() {
  return (
    <Link to="/" aria-label="SellSync home" className="flex w-fit items-center gap-3">
      {/* Basket mark cropped from the transparent logo; wordmark set in white for the navy footer */}
      <span aria-hidden="true" className="block h-[60px] w-[44px] shrink-0 overflow-hidden">
        <img src="/loaderlogo.png" alt="" loading="lazy" decoding="async" className="h-[60px] w-auto max-w-none" />
      </span>
      <span className="leading-none">
        <span className="block text-[34px] font-extrabold tracking-tight text-white">SELL SYNC</span>
        <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.06em] text-brand-orange">
          Smart Sales, Anytime, Anywhere.
        </span>
      </span>
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="w-full bg-brand-navy font-inter text-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="brand-container grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] lg:gap-x-10"
      >
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <FooterLogo />
          <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed text-white/80">
            The all-in-one retail POS platform for liquor stores, convenience stores, grocery stores and more.
          </p>
          <div className="mt-6 flex items-center gap-5">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-white transition-colors hover:text-brand-orange"
              >
                <Icon className="h-6 w-6" strokeWidth={label === "YouTube" ? 2 : 1.75} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-[17px] font-bold text-white">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.to} className={linkClass}>{l.label}</a>
                  ) : (
                    <Link to={l.to} className={linkClass}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </motion.div>

      <div className="border-t border-white/15">
        <div className="brand-container flex flex-col items-center justify-between gap-3 pb-24 pt-5 md:flex-row md:pb-5">
          <p className="text-[14px] text-white/80">&copy; {new Date().getFullYear()} SellSync. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center text-[14px]">
            <Link to="/privacy-policy" className="pr-5 text-white/80 transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="h-4 w-px bg-white/40" />
            <Link to="/terms-of-service" className="pl-5 text-white/80 transition-colors hover:text-white">
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
