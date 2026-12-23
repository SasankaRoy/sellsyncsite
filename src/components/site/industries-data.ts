import {
  BarChart3,
  Building2,
  Calculator,
  ClipboardList,
  Clock,
  Cloud,
  Fuel,
  Gift,
  Heart,
  IdCard,
  Layers,
  Mail,
  Martini,
  Package,
  Paintbrush,
  Percent,
  ScanBarcode,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Tag,
  Ticket,
  TrendingUp,
  Wine,
  Zap,
  type LucideIcon,
} from "lucide-react"

/**
 * Content for the industry detail pages (/industries/:slug), also used by the
 * header menu, the home "Industries We Serve" strip and the industry cards.
 * Every industry has its own challenges, features, spotlight and business types.
 */

export type IndustryFeature = { icon: LucideIcon; title: string; text: string }
export type IndustryChallenge = { problem: string; detail: string; solution: string }

export type Industry = {
  slug: string
  name: string
  icon: LucideIcon
  /** Card / strip photo (cropped). */
  image: string
  /** Wide photo behind the page header. */
  heroImage: string
  /** Focus point of the hero photo (CSS object-position), so the subject stays in view. */
  heroImagePosition?: string
  /** "right" keeps the photo on the right of the header (subject stays clear of the text). */
  heroImageSide?: "full" | "right"
  heroTitle: string
  heroHighlight: string
  intro: string
  /** One-line summary for cards and the meta description. */
  summary: string
  challengesTitle: string
  challenges: IndustryChallenge[]
  featuresTitle: string
  features: IndustryFeature[]
  spotlight: { title: string; text: string; points: string[]; image: string; imageAlt: string }
  businesses: string[]
}

const photo = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&q=70&w=${w}${h ? `&h=${h}` : ""}&fit=crop`

export const INDUSTRY_PAGES: Industry[] = [
  {
    slug: "liquor-stores",
    name: "Liquor Stores",
    icon: Wine,
    image: photo("1582819509237-d5b75f20ff7a", 700, 520),
    heroImage: photo("1582819509237-d5b75f20ff7a", 2000),
    heroImagePosition: "center 25%",
    heroTitle: "The POS Built for",
    heroHighlight: "Liquor Stores.",
    intro:
      "Check IDs, ring up singles and cases, and keep thousands of bottles in stock without the guesswork. SellSync handles the busiest Friday night as easily as a quiet Tuesday.",
    summary: "Age verification, case and bottle pricing, and fast scanning for busy weekend rushes.",
    challengesTitle: "The everyday headaches of running a liquor store, solved",
    challenges: [
      {
        problem: "Checking IDs on every sale",
        detail: "One missed ID check can put your license at risk.",
        solution: "SellSync prompts cashiers to verify age on every alcohol sale, every time.",
      },
      {
        problem: "Thousands of bottles, sizes and packs",
        detail: "Singles, 6-packs and cases of the same product all need the right price.",
        solution: "Sell each size at its own price and scan any of them in seconds.",
      },
      {
        problem: "Distributor invoices piling up",
        detail: "Typing in long invoices line by line eats hours every week.",
        solution: "Upload the invoice and AI adds the items, quantities and costs for you.",
      },
    ],
    featuresTitle: "Everything a liquor store needs behind the counter",
    features: [
      { icon: IdCard, title: "Age Verification at Checkout", text: "Prompt cashiers to check ID on every alcohol sale, so compliance never depends on memory." },
      { icon: Tag, title: "Single, Pack & Case Pricing", text: "Sell bottles, packs and cases at the right price for each, scanned in seconds." },
      { icon: Percent, title: "Mix-and-Match Wine Deals", text: "Run offers like “any 3 wines for $30” that apply automatically at the register." },
      { icon: Sparkles, title: "AI Invoice Receiving", text: "Upload distributor invoices and AI adds the items, quantities and costs to your stock." },
      { icon: ClipboardList, title: "Weekend-Ready Reordering", text: "Low-stock alerts and purchase orders based on what actually sells, before the weekend rush." },
      { icon: Gift, title: "Rewards for Regulars", text: "Reward your loyal customers with points and perks that keep them coming back." },
    ],
    spotlight: {
      title: "Shorter lines on your busiest nights",
      text: "Fast scanning, one-tap shortcuts for top sellers and every payment type on one screen keep customers moving.",
      points: [
        "Barcode scanning and shortcuts for best sellers",
        "Card, cash and split payments on one screen",
        "Offline mode keeps the register running",
        "End-of-day cash reconciliation with one clear report",
      ],
      image: "/hardware/sellsync-pos-terminal-checkout.webp",
      imageAlt: "SellSync POS terminal showing the checkout with a wine bottle in the cart",
    },
    businesses: ["Liquor Stores", "Wine Shops", "Craft Beer Stores", "Breweries", "Distilleries", "Tasting Rooms", "Package Stores"],
  },
  {
    slug: "convenience-stores",
    name: "Convenience Stores",
    icon: Store,
    image: photo("1604719312566-8912e9227c6a", 700, 520),
    heroImage: photo("1604719312566-8912e9227c6a", 2000),
    heroTitle: "Keep Every Counter Moving in Your",
    heroHighlight: "Convenience Store.",
    intro:
      "Grab-and-go customers, thousands of small items and a line that never stops. SellSync gives convenience stores lightning-fast checkout and tight control over every shift.",
    summary: "Grab-and-go checkout, cooler and shelf inventory, and shift-by-shift cash control.",
    challengesTitle: "Built for small baskets and big foot traffic",
    challenges: [
      {
        problem: "Long lines at rush hour",
        detail: "Morning coffee and evening snack runs all arrive at once.",
        solution: "One-tap shortcuts and instant scanning ring up a basket in seconds.",
      },
      {
        problem: "Thousands of low-margin items",
        detail: "Small losses on snacks, drinks and essentials quietly add up.",
        solution: "Real-time inventory and margin reports show exactly where money goes.",
      },
      {
        problem: "Many cashiers, many shifts",
        detail: "It's hard to know who did what, and whether the drawer is right.",
        solution: "Permissions, clock-in and shift-by-shift cash counts keep everyone accountable.",
      },
    ],
    featuresTitle: "Tools for fast, high-traffic stores",
    features: [
      { icon: Zap, title: "Lightning-Fast Checkout", text: "Scan, tap a shortcut or search to ring up snacks, drinks and essentials in seconds." },
      { icon: Layers, title: "Grab-and-Go Shortcuts", text: "Put coffee, hot food and best sellers one tap away on the checkout screen." },
      { icon: Package, title: "Cooler & Shelf Inventory", text: "Track every drink, snack and household item as it sells, so nothing runs empty." },
      { icon: Ticket, title: "Lottery & Everyday Extras", text: "Keep lottery and other counter sales in the same system as the rest of your store." },
      { icon: ShieldCheck, title: "Shift & Staff Control", text: "Clock-in, permissions and drawer access set per employee, shift after shift." },
      { icon: Percent, title: "Snack & Drink Combos", text: "Run combo deals like “any drink + chips for $4” that apply automatically." },
    ],
    spotlight: {
      title: "Made for long hours and busy counters",
      text: "Whether you open at dawn or never close, SellSync keeps sales, staff and stock under control.",
      points: [
        "Offline mode keeps sales going if the internet drops",
        "Cash reconciliation at every shift change",
        "Low-stock alerts on your fastest movers",
        "Check sales remotely from your phone or laptop",
      ],
      image: "/hardware/sellsync-pos-terminal-inventory.webp",
      imageAlt: "SellSync POS terminal showing the inventory item list",
    },
    businesses: ["Convenience Stores", "Corner Stores", "Bodegas", "Mini-Marts", "Delis", "Campus Stores", "Travel Stops"],
  },
  {
    slug: "smoke-vape-shops",
    name: "Smoke & Vape Shops",
    icon: Cloud,
    image: photo("1768678217991-4b599f690dff", 700, 520),
    heroImage: photo("1768678217991-4b599f690dff", 2000),
    heroImageSide: "right",
    heroTitle: "Smarter POS for",
    heroHighlight: "Smoke & Vape Shops.",
    intro:
      "Hundreds of flavors, strengths and devices, strict age rules and trends that change every month. SellSync keeps every product, every ID check and every regular customer under control.",
    summary: "Age checks on every sale, organized flavors and strengths, and loyalty for regulars.",
    challengesTitle: "What makes smoke and vape retail different",
    challenges: [
      {
        problem: "Hundreds of near-identical products",
        detail: "The same device in ten flavors and four strengths is easy to mix up.",
        solution: "Organize items by brand, flavor and strength, and scan the exact one every time.",
      },
      {
        problem: "Strict age-restricted sales",
        detail: "Every tobacco and vape sale needs an ID check, without slowing the line.",
        solution: "SellSync prompts cashiers to verify age before the sale can continue.",
      },
      {
        problem: "Trends that change overnight",
        detail: "Today's best seller can be tomorrow's dead stock.",
        solution: "Sales reports show what's trending, so you reorder winners and drop slow movers.",
      },
    ],
    featuresTitle: "Everything your shop needs to sell responsibly and grow",
    features: [
      { icon: IdCard, title: "ID Check on Every Sale", text: "Age verification prompts on tobacco and vape products remind every cashier to check ID." },
      { icon: Layers, title: "Organized by Flavor & Strength", text: "Group products by brand, flavor and nicotine strength so staff find the right item fast." },
      { icon: TrendingUp, title: "Trend & Sell-Through Reports", text: "See which flavors and devices are moving, and which are sitting on the shelf." },
      { icon: Sparkles, title: "Distributor Invoice Scanning", text: "Turn distributor invoices into stock with AI, instead of typing every line." },
      { icon: Gift, title: "Loyalty for Regulars", text: "Points and rewards that give regular customers a reason to come back to you." },
      { icon: Percent, title: "Bundle Promotions", text: "Run bundle deals on pods, coils and accessories that apply automatically at checkout." },
    ],
    spotlight: {
      title: "Turn first-time buyers into regulars",
      text: "Smoke and vape customers are loyal to the shops that know them. SellSync helps you stay in touch.",
      points: [
        "Customer loyalty points and rewards",
        "Email marketing workflows for new and returning customers",
        "Promotions on new arrivals and best sellers",
        "Reports on your most valuable customers",
      ],
      image: "/hardware/sellsync-pos-terminal-marketing.webp",
      imageAlt: "SellSync POS terminal showing the email marketing workflows",
    },
    businesses: ["Smoke Shops", "Vape Shops", "Tobacco Outlets", "Cigar Shops", "CBD Stores", "Hookah Lounges"],
  },
  {
    slug: "grocery-stores",
    name: "Grocery Stores",
    icon: ShoppingCart,
    image: photo("1542838132-92c53300491e", 700, 520),
    heroImage: photo("1542838132-92c53300491e", 2000),
    heroTitle: "Smarter Checkout and Inventory for",
    heroHighlight: "Grocery Stores.",
    intro:
      "From produce to pantry, manage thousands of products, dozens of vendors and weekly promotions in one system that keeps every aisle in sync.",
    summary: "Thousands of SKUs, vendor invoices and weekly promotions, all kept in sync.",
    challengesTitle: "Running a grocery store means juggling a lot",
    challenges: [
      {
        problem: "Prices that change every week",
        detail: "Weekly specials mean new prices on the shelf and at the register.",
        solution: "Update prices once and print fresh shelf labels straight from SellSync.",
      },
      {
        problem: "Dozens of vendors and deliveries",
        detail: "Every supplier sends different invoices on different days.",
        solution: "Vendor management and AI invoice scanning turn deliveries into stock fast.",
      },
      {
        problem: "Thin margins on every aisle",
        detail: "It's hard to see which categories actually make money.",
        solution: "Profit and inventory analytics by category show where to focus.",
      },
    ],
    featuresTitle: "Tools for every aisle and every supplier",
    features: [
      { icon: ScanBarcode, title: "High-Volume Checkout", text: "Barcode scanning and quick search keep long grocery lines moving." },
      { icon: Package, title: "Thousands of Items, Organized", text: "Categories, vendors and costs for every product, updated in real time." },
      { icon: Sparkles, title: "AI Invoice Receiving", text: "Turn supplier invoices into stock without typing in every line." },
      { icon: ClipboardList, title: "Smart Purchase Ordering", text: "Reorder from what actually sells, with alerts before shelves go empty." },
      { icon: Percent, title: "Weekly Specials", text: "Mix-and-match deals and discounts that apply automatically at checkout." },
      { icon: Tag, title: "Shelf & Price Labels", text: "Print barcode and price labels straight from SellSync whenever prices change." },
    ],
    spotlight: {
      title: "Know your margins, aisle by aisle",
      text: "See which categories, products and vendors drive your profit, and act on it the same day.",
      points: [
        "Sales, profit and inventory analytics by category",
        "Automated daily, weekly and monthly reports",
        "Vendor management with full order history",
        "Multi-store management for growing chains",
      ],
      image: "/hardware/sellsync-pos-terminal-reports.webp",
      imageAlt: "SellSync POS terminal showing the reports and analytics screen",
    },
    businesses: ["Supermarkets", "Farmers' Markets", "Organic Food Stores", "Specialty Grocers", "Butchers", "Seafood Markets", "International Markets"],
  },
  {
    slug: "general-retail",
    name: "General Retail",
    icon: ShoppingBag,
    image: photo("1607082348824-0a96f2a4b9da", 700, 520),
    heroImage: photo("1441984904996-e0b6ba687e04", 2000),
    heroTitle: "One POS for Every Kind of",
    heroHighlight: "Retail Store.",
    intro:
      "Gift shops, hardware stores, electronics and specialty retailers: SellSync brings sales, stock and customers together so you can spend less time on admin and more time selling.",
    summary: "Products, loyalty and reporting for gift shops, hardware stores and specialty retailers.",
    challengesTitle: "Less admin, more selling",
    challenges: [
      {
        problem: "Too many disconnected tools",
        detail: "A register, a spreadsheet and a separate loyalty app that never agree.",
        solution: "Sales, inventory, customers and reports live in one connected system.",
      },
      {
        problem: "Customers who buy once and disappear",
        detail: "Without a way to stay in touch, first-time shoppers rarely return.",
        solution: "Loyalty rewards and email workflows bring customers back.",
      },
      {
        problem: "Guessing what to reorder",
        detail: "Slow movers tie up cash while best sellers run out.",
        solution: "Best-seller and slow-mover reports show exactly what to buy next.",
      },
    ],
    featuresTitle: "Everything you need to run and grow your store",
    features: [
      { icon: Package, title: "Easy Product Management", text: "Add products, categories and prices quickly, and find any item in seconds." },
      { icon: ScanBarcode, title: "Barcode & Label Printing", text: "Scan everything at checkout and print your own barcode and price labels." },
      { icon: Gift, title: "Customer Loyalty & Rewards", text: "Turn first-time shoppers into regulars with points and rewards." },
      { icon: Mail, title: "Email Marketing Workflows", text: "Welcome new customers and win back quiet ones with automatic emails." },
      { icon: BarChart3, title: "Sales & Profit Analytics", text: "Know your best sellers, slow movers and margins at a glance." },
      { icon: Building2, title: "Ready for More Locations", text: "Open a second store and manage both from one account." },
    ],
    spotlight: {
      title: "Grow your store, not your workload",
      text: "Staff, promotions and reporting tools that run in the background while you focus on customers.",
      points: [
        "Promotions, multi-buy offers and mix-and-match deals",
        "Employee permissions plus clock-in and clock-out",
        "Manage your store remotely from a laptop or phone",
        "Automated daily, weekly and monthly reports",
      ],
      image: "/hardware/sellsync-pos-terminal-dashboard-front.webp",
      imageAlt: "SellSync POS terminal showing the admin sales dashboard",
    },
    businesses: ["Gift Shops", "Hardware Stores", "Electronics Stores", "Bookstores", "Toy Stores", "Home Goods", "Sporting Goods", "Dollar Stores"],
  },
  {
    slug: "gas-stations",
    name: "Gas Stations",
    icon: Fuel,
    image: "/industries/gas-station.webp",
    heroImage: "/industries/gas-station.webp",
    heroImagePosition: "center 60%",
    heroTitle: "Run the Store Side of Your",
    heroHighlight: "Gas Station.",
    intro:
      "Fast in-store checkout, age-restricted sales and inventory that keeps up with around-the-clock traffic, with every shift and every drawer accounted for.",
    summary: "Fast in-store checkout, age-restricted sales and shift control for 24/7 stations.",
    challengesTitle: "Built for stations that never close",
    challenges: [
      {
        problem: "Around-the-clock shifts",
        detail: "Different staff every few hours, often with no manager on site.",
        solution: "Clock-in, permissions and remote reports keep you in control from anywhere.",
      },
      {
        problem: "Cash changing hands all day",
        detail: "Drawer differences are hard to trace back to the right shift.",
        solution: "Count and reconcile the drawer at every shift change.",
      },
      {
        problem: "More than one station to manage",
        detail: "Checking each site separately takes hours.",
        solution: "Run every location from one account and compare them side by side.",
      },
    ],
    featuresTitle: "Built for 24/7 stations and the stores inside them",
    features: [
      { icon: Zap, title: "Fast In-Store Checkout", text: "Ring up snacks, drinks and grab-and-go items quickly so customers get back on the road." },
      { icon: IdCard, title: "Age Verification", text: "ID prompts on tobacco, vape and alcohol sales help protect your license." },
      { icon: Package, title: "Inventory Across the Store", text: "Track every cooler, shelf and back-room item in real time." },
      { icon: Clock, title: "Shift Management", text: "Employee clock-in, clock-out and permissions for every shift, day or night." },
      { icon: Calculator, title: "Cash Reconciliation", text: "Spot cash differences right away and see which shift they came from." },
      { icon: Building2, title: "Multi-Location Control", text: "See every station's sales and stock in one dashboard." },
    ],
    spotlight: {
      title: "Built for around-the-clock operations",
      text: "Keep the register running, the shelves stocked and the numbers clear, even when you are not on site.",
      points: [
        "Offline mode keeps the register running",
        "Sales and reports available remotely, anytime",
        "Low-stock alerts before the late-night rush",
        "Location-level reports for every station",
      ],
      image: "/hardware/sellsync-pos-terminal-locations.webp",
      imageAlt: "SellSync POS terminal showing the store locations screen",
    },
    businesses: ["Gas Stations", "Truck Stops", "Travel Centers", "Fuel & Convenience Stores", "Car Washes with Retail"],
  },
  {
    slug: "bars",
    name: "Bars",
    icon: Martini,
    image: photo("1543007630-9710e4a00a20", 700, 520),
    heroImage: photo("1514933651103-005eec06c04b", 2000),
    heroImagePosition: "center 40%",
    heroTitle: "A Faster, Smarter POS for",
    heroHighlight: "Bars & Pubs.",
    intro:
      "Quick checkout when the bar is three deep, ID checks on every alcohol sale, and liquor inventory you can trust, with every shift and every drawer accounted for.",
    summary: "Fast checkout, ID checks and liquor inventory for busy bars and pubs.",
    challengesTitle: "Built for the busiest nights of the week",
    challenges: [
      {
        problem: "The rush hits all at once",
        detail: "When the bar is packed, every slow transaction costs you another round.",
        solution: "Product shortcuts and split payments keep the line moving.",
      },
      {
        problem: "Bottles go missing",
        detail: "It's hard to tell what was sold and what simply disappeared.",
        solution: "Live inventory shows what moved, and low-stock alerts flag what's running out.",
      },
      {
        problem: "Late shifts and shared drawers",
        detail: "Different bartenders work the same register through the night.",
        solution: "Personal logins, permissions and a drawer count at every shift change.",
      },
    ],
    featuresTitle: "Everything behind the bar, in one system",
    features: [
      { icon: Zap, title: "Fast Checkout", text: "Product shortcuts put your most-poured drinks one tap away." },
      { icon: IdCard, title: "Age Verification", text: "ID prompts on alcohol sales help protect your license." },
      { icon: Package, title: "Liquor Inventory", text: "Track every bottle, keg and case in real time." },
      { icon: ClipboardList, title: "Purchase Orders & Vendors", text: "Reorder from distributors and scan their invoices straight into stock." },
      { icon: Percent, title: "Specials & Promotions", text: "Run drink specials and multi-buy deals that apply automatically." },
      { icon: Calculator, title: "Shift & Cash Control", text: "Clock-in, permissions and end-of-shift drawer counts for every bartender." },
    ],
    spotlight: {
      title: "Keep the bar stocked and the numbers clear",
      text: "Know what's selling, what's running low and how every shift performed, even when you're not there.",
      points: [
        "Offline mode keeps the register running",
        "Low-stock alerts before the weekend rush",
        "Sales by employee and by shift",
        "Reports available remotely, anytime",
      ],
      image: "/hardware/sellsync-pos-terminal-ai-invoice.webp",
      imageAlt: "SellSync POS terminal showing AI invoice scanning",
    },
    businesses: ["Bars", "Pubs", "Taprooms", "Wine Bars", "Cocktail Lounges", "Brewpubs"],
  },
  {
    slug: "nail-salons",
    name: "Nail Salons",
    icon: Paintbrush,
    image: photo("1604654894610-df63bc536371", 700, 520),
    heroImage: photo("1632345031435-8727f6897d53", 2000),
    heroImagePosition: "center 45%",
    heroTitle: "Smooth Checkout for Your",
    heroHighlight: "Nail Salon.",
    intro:
      "Ring up services and retail in one sale, reward the clients who keep coming back, and keep polish and supplies stocked, without juggling notebooks and spreadsheets.",
    summary: "Quick checkout for services and retail, client loyalty and supply inventory for nail salons.",
    challengesTitle: "Less time at the register, more time with clients",
    challenges: [
      {
        problem: "Services and products in one visit",
        detail: "Clients want to pay for a manicure and a bottle of polish together.",
        solution: "Add services and retail items to the same sale, and split payment between card and cash.",
      },
      {
        problem: "Keeping regulars coming back",
        detail: "Repeat clients are the heart of a salon, and they're easy to lose.",
        solution: "Loyalty points and promotions reward every return visit.",
      },
      {
        problem: "Supplies run out at the worst time",
        detail: "Running out of a popular color or gel means disappointed clients.",
        solution: "Track polish, gels and retail stock, with low-stock alerts before you run out.",
      },
    ],
    featuresTitle: "Made for the front desk of a busy salon",
    features: [
      { icon: Zap, title: "Fast Checkout", text: "Ring up services and retail products together in a few taps." },
      { icon: Heart, title: "Client Loyalty", text: "Points on every visit and rewards your clients can use next time." },
      { icon: Percent, title: "Promotions & Discounts", text: "Run seasonal offers and package deals that apply automatically." },
      { icon: Package, title: "Supply & Retail Inventory", text: "Know exactly how much polish, gel and retail stock you have." },
      { icon: Clock, title: "Team Time Clock", text: "Staff clock in and out, and you see sales by team member." },
      { icon: Calculator, title: "Cash Reconciliation", text: "Count the drawer at close and spot differences right away." },
    ],
    spotlight: {
      title: "Know your clients and your numbers",
      text: "See who your regulars are, what they buy and how the salon is doing, from the front desk or from home.",
      points: [
        "Client profiles with purchase history",
        "Loyalty data for email campaigns",
        "Daily, weekly and monthly reports",
        "Manage the salon remotely from your phone",
      ],
      image: "/hardware/sellsync-pos-terminal-marketing.webp",
      imageAlt: "SellSync POS terminal showing the marketing screen",
    },
    businesses: ["Nail Salons", "Nail Bars", "Manicure & Pedicure Studios", "Beauty Salons with Retail", "Spas with Retail"],
  },
]

export const industryPath = (slug: string) => `/industries/${slug}`

export const findIndustry = (slug?: string) => INDUSTRY_PAGES.find((i) => i.slug === slug)
