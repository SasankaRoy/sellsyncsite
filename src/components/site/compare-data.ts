/**
 * Competitor comparison content for /compare and /compare/:slug.
 *
 * IMPORTANT: competitor details change often. Check every competitor cell against the
 * provider's own website before publishing, and update COMPARE_REVIEWED when you do.
 * Status: "yes" = available, "partial" = limited / add-on / varies, "no" = not available.
 */

export const COMPARE_REVIEWED = "December 2026"

export type Status = "yes" | "partial" | "no"
export type CompareCell = { status: Status; text: string }

export type CompareRowKey =
  | "focus"
  | "ageVerification"
  | "casePricing"
  | "aiInvoice"
  | "offline"
  | "loyalty"
  | "multiStore"
  | "hardware"
  | "contracts"
  | "support"
  | "setup"

export const COMPARE_ROWS: { key: CompareRowKey; label: string }[] = [
  { key: "focus", label: "Built for liquor, convenience, smoke & gas stores" },
  { key: "ageVerification", label: "Age verification at checkout" },
  { key: "casePricing", label: "Case, pack & bottle pricing" },
  { key: "aiInvoice", label: "AI vendor invoice scanning" },
  { key: "offline", label: "Offline mode" },
  { key: "loyalty", label: "Built-in loyalty & rewards" },
  { key: "multiStore", label: "Multi-store management" },
  { key: "hardware", label: "POS hardware" },
  { key: "contracts", label: "Contracts" },
  { key: "support", label: "Support" },
  { key: "setup", label: "Setup & onboarding" },
]

export const SELLSYNC_VALUES: Record<CompareRowKey, CompareCell> = {
  focus: { status: "yes", text: "Purpose-built for these stores" },
  ageVerification: { status: "yes", text: "ID scanning and prompts on restricted items" },
  casePricing: { status: "yes", text: "Built in" },
  aiInvoice: { status: "yes", text: "Built in, with one-click approval" },
  offline: { status: "yes", text: "Full checkout offline, auto-sync" },
  loyalty: { status: "yes", text: "Included from the Pro plan" },
  multiStore: { status: "yes", text: "Included from the Pro plan" },
  hardware: { status: "yes", text: "Ready-to-use bundles, 3-year warranty, lease options" },
  contracts: { status: "yes", text: "No long-term contracts" },
  support: { status: "yes", text: "24/7 support, dedicated manager on Enterprise" },
  setup: { status: "yes", text: "Guided setup, on-site setup on Enterprise" },
}

export type Competitor = {
  slug: string
  name: string
  /** One line for cards on the hub page. */
  short: string
  /** Who the competitor is generally a good fit for (keep it fair). */
  summary: string
  chooseSellSync: string[]
  chooseThem: string[]
  differences: { title: string; text: string }[]
  values: Record<CompareRowKey, CompareCell>
}

export const COMPETITORS: Competitor[] = [
  {
    slug: "square",
    name: "Square",
    short: "A popular all-purpose POS. See how it stacks up for liquor and convenience stores.",
    summary:
      "Square is an easy-to-start POS used by many kinds of businesses, from coffee shops to pop-up sellers. Stores with large catalogs, age-restricted products and frequent vendor deliveries often need tools that go further.",
    chooseSellSync: [
      "You sell age-restricted products and want ID checks built into checkout",
      "You receive many vendor invoices and want them turned into stock with a quick review",
      "You need case, pack and bottle pricing without workarounds",
      "You want loyalty and marketing included in your plan rather than as paid add-ons",
    ],
    chooseThem: [
      "You run a very small or mobile business with a short product list",
      "You mainly need basic card payments and a free starter plan",
    ],
    differences: [
      {
        title: "Made for high-volume retail",
        text: "SellSync is designed around busy counters with thousands of products, quick scanning and case pricing, which are everyday needs in liquor and convenience stores.",
      },
      {
        title: "Inventory that fills itself",
        text: "AI invoice scanning reads vendor invoices and updates stock in a click, instead of typing every line in by hand.",
      },
      {
        title: "Loyalty included",
        text: "Loyalty and email marketing come with SellSync Pro and Enterprise, rather than as separately priced add-ons.",
      },
    ],
    values: {
      focus: { status: "partial", text: "General retail and food service" },
      ageVerification: { status: "partial", text: "Varies by plan and setup" },
      casePricing: { status: "partial", text: "Limited, often needs workarounds" },
      aiInvoice: { status: "no", text: "Not built in" },
      offline: { status: "partial", text: "Offline card payments, with limits" },
      loyalty: { status: "partial", text: "Paid add-on" },
      multiStore: { status: "yes", text: "Available" },
      hardware: { status: "yes", text: "Square's own hardware" },
      contracts: { status: "yes", text: "No long-term contracts" },
      support: { status: "partial", text: "Varies by plan" },
      setup: { status: "partial", text: "Mostly self-setup" },
    },
  },
  {
    slug: "clover",
    name: "Clover",
    short: "Well-known hardware and app marketplace. Compare costs, flexibility and retail tools.",
    summary:
      "Clover pairs its own hardware with an app marketplace and is often sold through banks and payment resellers. Many retail features come from third-party apps, so costs and support can vary from store to store.",
    chooseSellSync: [
      "You want liquor and convenience store tools built in, not added through separate apps",
      "You prefer one company for software, hardware and support",
      "You want clear monthly pricing with no long-term contracts",
      "You want AI invoice scanning to speed up receiving",
    ],
    chooseThem: [
      "You already use Clover hardware and are happy with your reseller",
      "You rely on a specific app from the Clover marketplace",
    ],
    differences: [
      {
        title: "Everything in one system",
        text: "Age checks, case pricing, loyalty and reporting are part of SellSync, so there are fewer apps to buy, connect and maintain.",
      },
      {
        title: "One point of contact",
        text: "SellSync supports the software and the hardware it ships, so you're not passed between a reseller, a processor and an app developer.",
      },
      {
        title: "Clear, contract-free plans",
        text: "Pick Starter, Pro or Enterprise, pay monthly and change plans as you grow.",
      },
    ],
    values: {
      focus: { status: "partial", text: "General retail and restaurants" },
      ageVerification: { status: "partial", text: "Varies, often through apps" },
      casePricing: { status: "partial", text: "Often through apps" },
      aiInvoice: { status: "partial", text: "Through third-party apps" },
      offline: { status: "partial", text: "Offline payments, with limits" },
      loyalty: { status: "partial", text: "Varies by plan or app" },
      multiStore: { status: "yes", text: "Available" },
      hardware: { status: "partial", text: "Clover's own hardware only" },
      contracts: { status: "partial", text: "Varies by reseller" },
      support: { status: "partial", text: "Varies by reseller" },
      setup: { status: "partial", text: "Through reseller or self-setup" },
    },
  },
  {
    slug: "lightspeed",
    name: "Lightspeed Retail",
    short: "A feature-rich retail POS. Compare it with a system built for c-stores and liquor.",
    summary:
      "Lightspeed Retail is a capable cloud POS that serves many retail categories, such as apparel, bikes and sporting goods. Liquor, convenience and smoke shops may find that some of their everyday needs require extra setup.",
    chooseSellSync: [
      "You run a liquor store, convenience store, smoke shop or gas station",
      "You want age verification and case pricing ready from day one",
      "You want a POS hardware bundle with a 3-year warranty",
      "You want loyalty included rather than added on",
    ],
    chooseThem: [
      "You sell apparel or products with many sizes and colors",
      "You need an advanced eCommerce storefront from your POS provider",
    ],
    differences: [
      {
        title: "Built for your aisles",
        text: "SellSync focuses on the stores it serves best, with tools like case pricing, age checks and fast scanning ready out of the box.",
      },
      {
        title: "Receiving made simple",
        text: "Scan a vendor invoice and SellSync matches the items to your catalog for one-click approval.",
      },
      {
        title: "Hardware that just works",
        text: "SellSync hardware bundles arrive configured, with a 3-year warranty and lease options.",
      },
    ],
    values: {
      focus: { status: "partial", text: "Broad retail categories" },
      ageVerification: { status: "partial", text: "Varies by setup" },
      casePricing: { status: "partial", text: "Possible with extra setup" },
      aiInvoice: { status: "partial", text: "Varies by plan" },
      offline: { status: "partial", text: "Limited" },
      loyalty: { status: "partial", text: "Paid add-on" },
      multiStore: { status: "yes", text: "Available" },
      hardware: { status: "partial", text: "Supported third-party hardware" },
      contracts: { status: "partial", text: "Monthly or annual terms" },
      support: { status: "yes", text: "Available" },
      setup: { status: "partial", text: "Onboarding packages available" },
    },
  },
  {
    slug: "legacy-pos",
    name: "Traditional POS Systems",
    short: "Still on an old server-based register? See what a modern cloud POS changes.",
    summary:
      "Traditional, server-based POS systems have run stores reliably for years, but they usually keep your data on one computer in the back office, need technicians for updates and make it hard to check your store from anywhere.",
    chooseSellSync: [
      "You want to see sales and stock from your phone, anywhere",
      "You're tired of paying for technician visits and manual updates",
      "You want your data safely backed up in the cloud",
      "You want modern tools like AI invoice scanning, loyalty and email marketing",
    ],
    chooseThem: [
      "Your current system does everything you need and is fully paid off",
      "You have no internet connection at your store",
    ],
    differences: [
      {
        title: "No server in the back room",
        text: "SellSync runs in the cloud, so a broken computer never means lost sales data.",
      },
      {
        title: "Updates arrive on their own",
        text: "New features and fixes are added automatically, at no extra cost and without downtime.",
      },
      {
        title: "Your store in your pocket",
        text: "Check sales, stock and staff from anywhere, and manage every location from one account.",
      },
    ],
    values: {
      focus: { status: "partial", text: "Varies by vendor" },
      ageVerification: { status: "partial", text: "Varies by vendor" },
      casePricing: { status: "partial", text: "Varies by vendor" },
      aiInvoice: { status: "no", text: "Rarely available" },
      offline: { status: "yes", text: "Runs locally" },
      loyalty: { status: "partial", text: "Usually third-party" },
      multiStore: { status: "partial", text: "Limited, often per-store servers" },
      hardware: { status: "partial", text: "Vendor-specific" },
      contracts: { status: "partial", text: "Often multi-year" },
      support: { status: "partial", text: "Varies, often paid visits" },
      setup: { status: "partial", text: "Technician install" },
    },
  },
]

export function getCompetitor(slug: string | undefined) {
  return COMPETITORS.find((c) => c.slug === slug)
}
