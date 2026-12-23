/**
 * Blog articles for /blog and /blog/:slug. Newest first; the first post is featured.
 * Each section becomes an <h2> with its paragraphs and an optional bullet list.
 */

export type BlogCategory = "Inventory" | "Compliance" | "Operations" | "Marketing" | "Hardware" | "Growth"

export type BlogSection = { heading: string; paragraphs: string[]; list?: string[] }

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  date: string
  readMinutes: number
  image: string
  imageAlt: string
  sections: BlogSection[]
  /** Optional link to the SellSync feature the article is about. */
  feature?: { label: string; to: string }
}

export const BLOG_CATEGORIES: BlogCategory[] = ["Inventory", "Compliance", "Operations", "Marketing", "Hardware", "Growth"]

/** Badge colours for each topic. */
export const CATEGORY_STYLE: Record<BlogCategory, string> = {
  Inventory: "bg-brand-blue/10 text-brand-blue",
  Compliance: "bg-rose-50 text-rose-700",
  Operations: "bg-brand-navy/10 text-brand-navy",
  Marketing: "bg-brand-orange/10 text-brand-orange-dark",
  Hardware: "bg-brand-sky/10 text-[#0B6E94]",
  Growth: "bg-emerald-50 text-emerald-700",
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "stop-typing-vendor-invoices",
    title: "Stop Typing Vendor Invoices: How AI Receiving Saves Hours Every Week",
    excerpt:
      "Entering vendor invoices by hand is slow and full of mistakes. Here's how AI invoice scanning turns a stack of paper into updated stock in minutes.",
    category: "Inventory",
    date: "December 2026",
    readMinutes: 6,
    image: "/dashboard/sellsync-ai-invoice-approval.webp",
    imageAlt: "SellSync AI invoice approval screen",
    feature: { label: "Explore AI Invoice Scanning", to: "/features/ai-invoice-scanning" },
    sections: [
      {
        heading: "The hidden cost of manual receiving",
        paragraphs: [
          "For most liquor and convenience stores, deliveries arrive several times a week. Each one comes with an invoice that someone has to read line by line and type into the POS. A single invoice can take 20 minutes or more, and a busy week can easily add up to several hours.",
          "Typing is also where mistakes creep in. A wrong cost or quantity quietly throws off your margins and your stock counts, and you often don't find out until a shelf is empty or a report looks strange.",
        ],
      },
      {
        heading: "How AI invoice scanning works",
        paragraphs: [
          "With SellSync, you take a photo of the invoice or upload the file. The AI reads each line, picks out the item, quantity and cost, and matches it to the products already in your catalog.",
          "You stay in control: SellSync shows you what it found and waits for your approval. Once you approve, stock levels and costs update in one step.",
        ],
        list: ["Upload a photo or a PDF of the invoice", "Review the matched items and costs", "Approve, and your stock is updated"],
      },
      {
        heading: "Tips for getting the most out of it",
        paragraphs: [
          "Keep your product catalog tidy, with clear names and barcodes, so matches are quick and accurate. Scan invoices on the day they arrive, so your stock is always current. And check new items the first time a vendor sends them, so SellSync learns how they map to your products.",
        ],
      },
      {
        heading: "The bottom line",
        paragraphs: [
          "Receiving should take minutes, not hours. Automating invoice entry gives you that time back, and keeps your costs and margins accurate at the same time.",
        ],
      },
    ],
  },
  {
    slug: "age-verification-checklist",
    title: "Age Verification at the Counter: A Simple Checklist for Store Owners",
    excerpt:
      "Selling alcohol, tobacco or vape products comes with strict rules. Use this checklist to help every cashier follow the rules on every shift.",
    category: "Compliance",
    date: "November 2026",
    readMinutes: 5,
    image: "/hardware/wireless-barcode-scanner-cutout.webp",
    imageAlt: "Wireless barcode scanner used for ID scanning",
    feature: { label: "Explore Age Verification", to: "/features/age-verification" },
    sections: [
      {
        heading: "Why it matters",
        paragraphs: [
          "A single underage sale can bring fines, license suspensions and damage to your store's reputation. Most mistakes happen when the counter is busy and a cashier skips a check just once.",
          "The best protection is a process that doesn't rely on memory. Your POS should prompt for a check at the right moment, every time.",
        ],
      },
      {
        heading: "Your age verification checklist",
        paragraphs: ["Run through this list with your team and revisit it whenever you hire someone new."],
        list: [
          "Mark every age-restricted product in your POS",
          "Turn on checkout prompts for those products",
          "Scan IDs instead of reading dates by eye where possible",
          "Train staff on accepted forms of ID and how to refuse a sale politely",
          "Review refused and overridden sales regularly",
          "Post clear signs about your ID policy at the counter",
        ],
      },
      {
        heading: "Let the system do the remembering",
        paragraphs: [
          "SellSync prompts for age verification whenever a restricted item is scanned and supports ID scanning with your barcode scanner. Combined with employee permissions, you can see who approved each sale and keep your whole team accountable.",
        ],
      },
      {
        heading: "Check your local rules",
        paragraphs: [
          "Age limits and ID rules differ between states and products. Always confirm the current requirements with your local licensing authority, and update your store settings whenever the rules change.",
        ],
      },
    ],
  },
  {
    slug: "end-of-day-cash-reconciliation",
    title: "End-of-Day Cash Counts Without the Headache",
    excerpt:
      "Drawer counts that never match? A few simple habits and the right POS tools make closing time faster and more accurate.",
    category: "Operations",
    date: "November 2026",
    readMinutes: 4,
    image: "/hardware/cash-drawer.webp",
    imageAlt: "POS cash drawer",
    feature: { label: "Explore Cash Reconciliation", to: "/features/cash-reconciliation" },
    sections: [
      {
        heading: "Why drawers come up short",
        paragraphs: [
          "Most cash differences come from small things: change given wrongly, a refund handled outside the system, or two people working from the same drawer. Over a month, these small gaps can add up to real money.",
        ],
      },
      {
        heading: "Habits that make counts match",
        paragraphs: ["A consistent routine does most of the work."],
        list: [
          "Start every shift with a counted, recorded opening float",
          "Give each cashier their own login and, ideally, their own drawer",
          "Process every refund and payout through the POS",
          "Count the drawer at every shift change, not only at closing",
          "Write a short note for any difference, however small",
        ],
      },
      {
        heading: "How SellSync helps",
        paragraphs: [
          "SellSync calculates change on every cash sale, records each payment with its order and tracks drawer counts shift by shift. When something doesn't match, you can see exactly which shift and which employee to talk to, instead of guessing.",
        ],
      },
    ],
  },
  {
    slug: "loyalty-programs-that-bring-customers-back",
    title: "Loyalty Programs That Actually Bring Customers Back",
    excerpt:
      "Points, perks and personal touches: how independent stores can build loyalty that big chains can't match.",
    category: "Marketing",
    date: "October 2026",
    readMinutes: 5,
    image: "/dashboard/sellsync-email-workflows.webp",
    imageAlt: "SellSync email marketing workflows screen",
    feature: { label: "Explore Loyalty & Rewards", to: "/features/loyalty-rewards" },
    sections: [
      {
        heading: "Your regulars are your business",
        paragraphs: [
          "In most neighborhood stores, a small group of regular customers brings in a large share of sales. Keeping them happy, and visiting a little more often, is one of the cheapest ways to grow.",
        ],
      },
      {
        heading: "Keep the program simple",
        paragraphs: [
          "The best loyalty programs are easy to explain at the counter in one sentence. Customers should know what they earn and when they'll get a reward.",
        ],
        list: [
          "Earn points on every purchase, with a clear reward goal",
          "Sign customers up at checkout with just a phone number",
          "Offer member-only deals on your best-selling items",
          "Celebrate milestones, like a birthday or a 10th visit",
        ],
      },
      {
        heading: "Automate the follow-up",
        paragraphs: [
          "Email workflows can welcome new members, thank customers after a purchase and invite back customers you haven't seen in a while, without you writing a single message by hand each time.",
          "SellSync includes loyalty and email marketing workflows from the Pro plan, so your rewards and messages all run from the same system as your checkout.",
        ],
      },
    ],
  },
  {
    slug: "choosing-pos-hardware",
    title: "Choosing POS Hardware for a Busy Convenience Store",
    excerpt:
      "Terminals, scanners, printers and cash drawers: what to look for so your counter keeps up during the rush.",
    category: "Hardware",
    date: "September 2026",
    readMinutes: 6,
    image: "/hardware/sellsync-dual-screen-pos-terminal.webp",
    imageAlt: "SellSync dual-screen POS terminal",
    feature: { label: "Browse POS Hardware", to: "/hardware" },
    sections: [
      {
        heading: "Start with the terminal",
        paragraphs: [
          "Your terminal is the heart of the counter. Look for a responsive touchscreen, enough power to stay quick with a large catalog and, ideally, a customer-facing display so shoppers can follow their order and total.",
        ],
      },
      {
        heading: "Don't skimp on the scanner",
        paragraphs: [
          "A fast, reliable barcode scanner makes the biggest difference to line speed. Choose one that reads damaged and on-screen barcodes and can scan IDs for age verification.",
        ],
      },
      {
        heading: "The rest of the counter",
        paragraphs: ["Round out your setup with equipment built for all-day use."],
        list: [
          "A fast thermal receipt printer",
          "A sturdy cash drawer that opens automatically on cash sales",
          "A label printer for barcodes and shelf prices",
        ],
      },
      {
        heading: "Buy as a bundle",
        paragraphs: [
          "Buying hardware that's already configured for your POS saves hours of setup and troubleshooting. SellSync hardware bundles arrive ready to use and come with a 3-year warranty, with lease options available.",
        ],
      },
    ],
  },
  {
    slug: "running-multiple-stores",
    title: "Opening a Second Store? 5 Things to Set Up First",
    excerpt:
      "Growing from one location to two is exciting, and a little scary. Get these five things in place before opening day.",
    category: "Growth",
    date: "August 2026",
    readMinutes: 5,
    image: "/dashboard/sellsync-locations.webp",
    imageAlt: "SellSync locations management screen",
    feature: { label: "Explore Multi-Store Management", to: "/features/multi-store" },
    sections: [
      {
        heading: "1. One product catalog",
        paragraphs: [
          "Keep a single, shared catalog for both stores, so prices and product details stay consistent. You can still set store-specific prices where you need them.",
        ],
      },
      {
        heading: "2. Separate stock for each location",
        paragraphs: [
          "Track inventory per store so you always know where each item is, and move stock between locations instead of over-ordering.",
        ],
      },
      {
        heading: "3. Clear roles for your team",
        paragraphs: [
          "Decide who manages each store and give them the right permissions. Store managers should see what they need without access to everything.",
        ],
      },
      {
        heading: "4. Reports you can compare",
        paragraphs: [
          "Look at sales and profit by store and side by side. It's the quickest way to spot what's working in one location and bring it to the other.",
        ],
      },
      {
        heading: "5. Access from anywhere",
        paragraphs: [
          "You can't be in two places at once. A cloud POS lets you check sales, stock and staff for both stores from your phone. SellSync's Pro and Enterprise plans include multi-store and remote management for exactly this.",
        ],
      },
    ],
  },
]

export function getPost(slug: string | undefined) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}
