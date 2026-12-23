/**
 * Page-by-page SEO: <title>, meta description and keywords for each URL.
 * SiteLayout looks up the current path here; an entry wins over the page's own title/description.
 * Titles are used exactly as written (" | SellSync" is not added again).
 *
 * `eyebrow` is the small keyword label shown above the headline on feature and industry pages.
 */

export type PageSeo = {
  title: string
  description: string
  keywords: string[]
  eyebrow?: string
}

export const PAGE_SEO: Record<string, PageSeo> = {
  "/": {
    title: "Retail POS Software & Hardware | SellSync",
    description:
      "Manage your retail business with SellSync POS. Explore software, hardware and inventory tools, and book a personalized demo.",
    keywords: ["retail POS system", "cloud retail POS"],
  },
  "/products": {
    title: "Cloud Retail POS Software | SellSync",
    description:
      "Explore SellSync retail checkout and store management software. See how it fits your daily operations in a personalized demo.",
    keywords: ["retail POS software", "point of sale system"],
  },
  "/hardware": {
    title: "Retail POS Hardware & Equipment | SellSync",
    description:
      "Explore compatible checkout terminals, scanners, printers and hardware packages for your retail business.",
    keywords: ["retail POS hardware", "POS terminal"],
  },
  "/features/real-time-inventory": {
    title: "Retail Inventory Management Software | SellSync",
    description: "Explore inventory tracking, stock control and product management tools designed for retail stores.",
    keywords: ["retail inventory management software", "stock control"],
    eyebrow: "Retail Inventory Management",
  },
  "/features/purchase-ordering": {
    title: "Smart Retail Ordering & Purchasing | SellSync",
    description: "Explore smarter purchasing workflows and stock replenishment tools for retail businesses.",
    keywords: ["retail purchase order software", "AI inventory ordering"],
    eyebrow: "Smart Retail Ordering",
  },
  "/features/payment-processing": {
    title: "Integrated Retail Payments | SellSync",
    description: "Learn about supported payment processing options and checkout integrations for your retail store.",
    keywords: ["integrated retail payments", "POS payment processing"],
    eyebrow: "Integrated Retail Payments",
  },
  "/features/loyalty-rewards": {
    title: "Retail Customer Loyalty & Rewards | SellSync",
    description: "Explore customer rewards and promotional tools designed to encourage repeat visits to your store.",
    keywords: ["retail loyalty software", "POS rewards"],
    eyebrow: "Retail Loyalty Software",
  },
  "/features/sales-profit-analytics": {
    title: "Retail Sales Reporting & Analytics | SellSync",
    description: "Explore sales reports and business insights to help you understand retail performance.",
    keywords: ["retail sales reporting", "POS analytics"],
    eyebrow: "Retail Sales Reporting",
  },
  "/features/multi-store": {
    title: "Multi-Store Retail POS | SellSync",
    description: "Explore tools for managing retail locations and reviewing store performance from one platform.",
    keywords: ["multi store POS", "multi location retail software"],
    eyebrow: "Multi-Store POS",
  },
  "/industries/liquor-stores": {
    title: "Liquor Store POS & Inventory Software | SellSync",
    description:
      "Explore POS tools for liquor stores, from checkout and product management to inventory and reporting.",
    keywords: ["liquor store POS system", "liquor inventory software"],
    eyebrow: "Liquor Store POS System",
  },
  "/industries/convenience-stores": {
    title: "Convenience Store POS Software | SellSync",
    description: "Explore checkout, inventory and reporting tools for convenience store operators. Request a demo.",
    keywords: ["convenience store POS system", "c-store software"],
    eyebrow: "Convenience Store POS System",
  },
  "/industries/smoke-vape-shops": {
    title: "Smoke & Vape Shop POS Software | SellSync",
    description: "Explore retail POS and product management tools for smoke and vape shop operators.",
    keywords: ["smoke shop POS", "vape shop inventory software"],
    eyebrow: "Smoke & Vape Shop POS",
  },
  "/industries/grocery-stores": {
    title: "Grocery Store POS Software | SellSync",
    description: "Explore checkout and inventory tools for grocery stores and independent markets.",
    keywords: ["grocery store POS", "supermarket POS software"],
    eyebrow: "Grocery Store POS",
  },
  "/industries/gas-stations": {
    title: "Gas Station Retail POS | SellSync",
    description:
      "Explore inside-store checkout and retail management tools for gas station operators. Ask about supported integrations.",
    keywords: ["gas station POS", "fuel retail POS"],
    eyebrow: "Gas Station POS",
  },
  "/industries/general-retail": {
    title: "Specialty Retail POS Software | SellSync",
    description:
      "Explore checkout, inventory and customer management tools for independent specialty retailers.",
    keywords: ["specialty retail POS", "small retail POS"],
    eyebrow: "Specialty Retail POS",
  },
  "/industries/bars": {
    title: "Bar POS System for Bars & Pubs | SellSync",
    description: "Explore fast checkout, ID checks, liquor inventory and shift controls for bars and pubs. Request a demo.",
    keywords: ["bar POS system", "pub POS software"],
    eyebrow: "Bar POS System",
  },
  "/industries/nail-salons": {
    title: "Nail Salon POS Software | SellSync",
    description: "Explore checkout for services and retail, client loyalty and supply inventory for nail salons. Request a demo.",
    keywords: ["nail salon POS", "salon POS software"],
    eyebrow: "Nail Salon POS",
  },
  "/pricing": {
    title: "Retail POS Plans & Pricing | SellSync",
    description: "Explore SellSync software and hardware options and request a quote tailored to your store.",
    keywords: ["retail POS pricing", "POS software plans"],
  },
  "/switch": {
    title: "Switch Your Retail POS to SellSync",
    description: "Learn about supported data migration, setup and training options when switching to SellSync.",
    keywords: ["switch POS system", "POS migration"],
  },
  "/about": {
    title: "About SellSync | Retail Technology",
    description:
      "Meet SellSync and learn about our approach to helping independent retailers manage their businesses.",
    keywords: ["SellSync POS company"],
  },
  "/blog": {
    title: "Retail POS Guides & Resources | SellSync",
    description:
      "Read practical guides about retail checkout, inventory management and choosing a POS system.",
    keywords: ["retail POS guides", "inventory tips"],
  },
  "/demo": {
    title: "Book a Free Retail POS Demo | SellSync",
    description: "See SellSync in action. Request a personalized demonstration for your retail business.",
    keywords: ["retail POS demo", "SellSync demo"],
  },
  "/contact": {
    title: "Contact SellSync | Sales & Support",
    description: "Contact SellSync for product questions, sales inquiries and support routing.",
    keywords: ["SellSync contact", "POS sales inquiry"],
  },
}

/**
 * Short URLs from the SEO plan that point to the site's existing pages.
 * They redirect in the app (App.tsx) and on the host (public/_redirects).
 */
export const SEO_REDIRECTS: Record<string, string> = {
  "/pos-software": "/products",
  "/features/inventory": "/features/real-time-inventory",
  "/features/smart-ordering": "/features/purchase-ordering",
  "/payments": "/features/payment-processing",
  "/features/loyalty": "/features/loyalty-rewards",
  "/features/reporting": "/features/sales-profit-analytics",
  "/industries/smoke-shops": "/industries/smoke-vape-shops",
  "/industries/grocery": "/industries/grocery-stores",
  "/industries/specialty-retail": "/industries/general-retail",
  "/resources": "/blog",
}

export function getPageSeo(pathname: string): PageSeo | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
  return PAGE_SEO[path]
}
