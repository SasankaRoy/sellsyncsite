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
