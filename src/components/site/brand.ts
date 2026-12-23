/**
 * SellSync brand primitives shared by the landing page and every menu page.
 * Colours live in tailwind.config.ts (`brand-*`), layout helpers in index.css.
 */

// Dark orange (#B94700) keeps white labels at WCAG AA (5.3:1).
export const ctaButton =
  "h-12 gap-2 rounded-[10px] border-0 bg-brand-orange-dark px-6 text-base font-semibold text-white shadow-sm hover:bg-brand-orange-darker focus-visible:outline-brand-orange"
export const outlineButton =
  "h-12 gap-2 rounded-[10px] border border-brand-blue bg-white px-6 text-base font-semibold text-brand-blue shadow-none hover:bg-brand-blue hover:text-white"
export const onDarkButton =
  "h-12 gap-2 rounded-[10px] border border-white/50 bg-transparent px-6 text-base font-semibold text-white shadow-none hover:bg-white/10 hover:text-white"
// Bright orange gradient CTA from the redesign (header + hero). Labels are bold and the
// lower half of the gradient is dark orange, so white text stays readable.
export const gradientCtaButton =
  "gap-2 rounded-[10px] border-0 bg-[linear-gradient(180deg,#FF851B_0%,#E8690C_55%,#B94700_100%)] font-bold text-white shadow-[0_8px_22px_-8px_rgba(255,133,27,0.75)] ring-1 ring-inset ring-white/20 hover:brightness-110 focus-visible:outline-brand-orange"

/** The one email address used across the website. */
export const SUPPORT_EMAIL = "support@sellsync.com";
export const SALES_PHONE = { display: "(706) 251-6132", href: "tel:+17062516132" } as const;

// One subtle, run-once reveal used across the site.
export const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const

export const NAV_ITEMS = [
  { label: "Products", to: "/products" },
  { label: "Features", to: "/features" },
  { label: "Hardware", to: "/hardware" },
  { label: "Industries", to: "/industries" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
] as const

/** Header menu from the redesign. `external` links are plain anchors (hash targets on the home page). */
export type NavLinkItem = { label: string; to: string; description?: string; external?: boolean }
export type NavMenuEntry = { label: string; to: string; children?: NavLinkItem[] }

export const NAV_MENU: NavMenuEntry[] = [
  {
    label: "Products",
    to: "/products",
    children: [
      { label: "POS Software", to: "/products", description: "Cloud POS for every checkout" },
      { label: "POS Hardware", to: "/hardware", description: "Terminals, scanners, printers & kits" },
      { label: "Book a Demo", to: "/demo", description: "See SellSync live with an expert" },
    ],
  },
  {
    label: "Industries",
    to: "/industries",
    children: [
      { label: "Liquor Stores", to: "/industries/liquor-stores" },
      { label: "Convenience Stores", to: "/industries/convenience-stores" },
      { label: "Smoke & Vape Shops", to: "/industries/smoke-vape-shops" },
      { label: "Grocery Stores", to: "/industries/grocery-stores" },
      { label: "Gas Stations", to: "/industries/gas-stations" },
      { label: "General Retail", to: "/industries/general-retail" },
      { label: "Bars", to: "/industries/bars" },
      { label: "Nail Salons", to: "/industries/nail-salons" },
      { label: "All Industries", to: "/industries" },
    ],
  },
  {
    label: "Features",
    to: "/features",
    children: [
      { label: "POS & Checkout", to: "/features#pos-checkout" },
      { label: "Inventory Management", to: "/features/real-time-inventory" },
      { label: "AI Invoice Scanning", to: "/features/ai-invoice-scanning" },
      { label: "Loyalty & Rewards", to: "/features/loyalty-rewards" },
      { label: "Reporting & Analytics", to: "/features/sales-profit-analytics" },
      { label: "Multi-Store Management", to: "/features/multi-store" },
    ],
  },
  { label: "Pricing", to: "/pricing" },
  {
    label: "Resources",
    to: "/blog",
    children: [
      { label: "Blog & Resource Center", to: "/blog" },
      { label: "Help Center", to: "/faq" },
      { label: "Video Tutorials", to: "/video-tutorials" },
      { label: "User Guides", to: "/user-guides" },
      { label: "What's New", to: "/whats-new" },
      { label: "Compare POS Systems", to: "/compare" },
    ],
  },
  {
    label: "Company",
    to: "/contact",
    children: [
      { label: "About Us", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
]
