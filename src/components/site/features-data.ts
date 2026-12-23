import {
  BarChart3,
  Building2,
  Calculator,
  CalendarClock,
  ChartColumn,
  ClipboardList,
  Clock,
  Cloud,
  CreditCard,
  Gift,
  IdCard,
  Monitor,
  Package,
  Percent,
  ScanBarcode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  WifiOff,
  type LucideIcon,
} from "lucide-react"

/**
 * SellSync features: six groups, 18 features. Each feature has its own page at
 * /features/:slug. Images are the current terminal mockups; swap them for real
 * feature screenshots when available.
 */

export type FeatureDetail = {
  slug: string
  group: string
  icon: LucideIcon
  title: string
  /** One line for cards and lists. */
  text: string
  heroTitle: string
  heroHighlight: string
  intro: string
  capabilities: { title: string; text: string }[]
  steps: { title: string; text: string }[]
  benefits: { title: string; text: string }[]
  /** Industry slugs from industries-data. */
  bestFor: string[]
  image: string
  imageAlt: string
}

export type FeatureGroup = {
  id: string
  tab: string
  icon: LucideIcon
  title: string
  intro: string
  image: string
  imageAlt: string
  features: string[]
}

const IMG = {
  checkout: "/hardware/sellsync-pos-terminal-checkout.webp",
  dashboard: "/hardware/sellsync-pos-terminal-dashboard-front.webp",
  dashboardLeft: "/hardware/sellsync-pos-terminal-dashboard-left.webp",
  dashboardRight: "/hardware/sellsync-pos-terminal-dashboard-right.webp",
  invoice: "/hardware/sellsync-pos-terminal-ai-invoice.webp",
  inventory: "/hardware/sellsync-pos-terminal-inventory.webp",
  marketing: "/hardware/sellsync-pos-terminal-marketing.webp",
  reports: "/hardware/sellsync-pos-terminal-reports.webp",
  locations: "/hardware/sellsync-pos-terminal-locations.webp",
}

export const FEATURES: FeatureDetail[] = [
  /* --------------------------- Checkout & Payments --------------------------- */
  {
    slug: "cloud-pos",
    group: "pos-checkout",
    icon: Cloud,
    title: "Cloud-Based POS System",
    text: "Ring up sales on any register, with your data stored securely in the cloud and in sync across every device.",
    heroTitle: "A Cloud POS That Goes",
    heroHighlight: "Wherever Your Business Goes.",
    intro:
      "SellSync runs in the cloud, so every register, every report and every store shares the same live data. No back-office server to maintain, no manual updates to install.",
    capabilities: [
      { title: "Every device in sync", text: "Sales made on one register show up instantly on every other register and in the back office." },
      { title: "No server in the back room", text: "Your data lives in secure cloud hosting instead of a computer that can fail or get stolen." },
      { title: "Automatic updates", text: "New features and fixes arrive on their own, without technicians or downtime." },
      { title: "Access from anywhere", text: "Log in from a laptop or phone to check sales, products and settings away from the store." },
    ],
    steps: [
      { title: "Sign in", text: "Log in to SellSync on your terminal, laptop or phone with your account." },
      { title: "Sell at the counter", text: "Every sale is saved to the cloud the moment it's completed." },
      { title: "See it everywhere", text: "Reports, stock levels and dashboards update across all devices in real time." },
    ],
    benefits: [
      { title: "Less IT to manage", text: "No local servers, backups or manual installs to worry about." },
      { title: "Always up to date", text: "Every location runs the latest version automatically." },
      { title: "Peace of mind", text: "If a register fails, your data is still safe in the cloud." },
    ],
    bestFor: ["convenience-stores", "general-retail", "gas-stations"],
    image: IMG.dashboard,
    imageAlt: "SellSync POS terminal showing the cloud admin dashboard",
  },
  {
    slug: "payment-processing",
    group: "pos-checkout",
    icon: CreditCard,
    title: "Integrated Payment Processing",
    text: "Take card, cash and split payments right at checkout, with every payment recorded against the sale.",
    heroTitle: "Every Payment Type,",
    heroHighlight: "One Smooth Checkout.",
    intro:
      "Accept cards, cash and split payments on the same screen your cashiers already use. Every payment is tied to its sale, so your totals always match.",
    capabilities: [
      { title: "Card and cash on one screen", text: "Cashiers choose the payment type and finish the sale without switching systems." },
      { title: "Split payments", text: "Let customers pay part by card and part by cash, or split between two cards." },
      { title: "Automatic change calculation", text: "SellSync shows the change due on cash sales, so there's no mental math at the counter." },
      { title: "Payments tied to sales", text: "Every payment is recorded with its order for clean reports and easy refunds." },
    ],
    steps: [
      { title: "Ring up the order", text: "Scan or tap the items and SellSync totals the sale with tax." },
      { title: "Choose how to pay", text: "Select card, cash or split, and complete the payment." },
      { title: "Print or skip the receipt", text: "The sale, payment and receipt are saved together automatically." },
    ],
    benefits: [
      { title: "Faster lines", text: "No juggling between a register and a separate card terminal workflow." },
      { title: "Fewer errors", text: "Totals and payments match, so end-of-day counts add up." },
      { title: "Happier customers", text: "Shoppers pay the way they prefer, including split payments." },
    ],
    bestFor: ["liquor-stores", "grocery-stores", "convenience-stores"],
    image: IMG.checkout,
    imageAlt: "SellSync checkout screen with the Pay button and bill details",
  },
  {
    slug: "barcode-label-printing",
    group: "pos-checkout",
    icon: ScanBarcode,
    title: "Barcode Scanning & Label Printing",
    text: "Scan items straight into the cart and print shelf and price labels directly from SellSync.",
    heroTitle: "Scan Faster. Label Smarter.",
    heroHighlight: "Sell More.",
    intro:
      "Barcode scanners ring items up instantly, and label printing keeps shelf prices matching the register. Together they remove the two biggest sources of checkout mistakes.",
    capabilities: [
      { title: "Instant scanning", text: "Scan a barcode and the item lands in the cart with the right price." },
      { title: "Print your own labels", text: "Create barcode and price labels for items that don't have them." },
      { title: "Shelf labels on price changes", text: "Update a price and print a fresh shelf label straight away." },
      { title: "Wireless scanner support", text: "Use corded or cordless barcode scanners at the counter and around the store." },
    ],
    steps: [
      { title: "Connect your scanner", text: "Plug in or pair your barcode scanner with the SellSync terminal." },
      { title: "Scan at checkout", text: "Items are added to the cart in a single beep." },
      { title: "Print labels as needed", text: "Choose products and print barcode or shelf labels on your label printer." },
    ],
    benefits: [
      { title: "No more price mistakes", text: "What's on the shelf matches what rings up at the register." },
      { title: "Faster checkout", text: "Scanning is quicker and more accurate than typing." },
      { title: "Tidier shelves", text: "Clear, consistent labels across the whole store." },
    ],
    bestFor: ["grocery-stores", "general-retail", "liquor-stores"],
    image: IMG.checkout,
    imageAlt: "SellSync checkout screen with scanned items in the cart",
  },
  {
    slug: "age-verification",
    group: "pos-checkout",
    icon: IdCard,
    title: "Age Verification",
    text: "Prompt cashiers to check ID on alcohol and tobacco sales, so every restricted sale follows the rules.",
    heroTitle: "Sell Age-Restricted Products",
    heroHighlight: "With Confidence.",
    intro:
      "SellSync flags alcohol, tobacco and vape products and prompts the cashier to check ID before the sale continues. Compliance becomes part of the checkout, not something to remember.",
    capabilities: [
      { title: "Restricted products flagged", text: "Mark products or categories as age-restricted once, and SellSync remembers." },
      { title: "Prompt at the right moment", text: "The ID check appears as soon as a restricted item is scanned." },
      { title: "Consistent for every cashier", text: "New and experienced staff follow the same process on every sale." },
      { title: "Works with fast checkout", text: "The prompt is quick, so lines keep moving while rules are followed." },
    ],
    steps: [
      { title: "Flag restricted items", text: "Set alcohol, tobacco and vape categories as age-restricted." },
      { title: "Scan at checkout", text: "When a restricted item is scanned, SellSync asks the cashier to check ID." },
      { title: "Confirm and continue", text: "The cashier confirms the customer's age and completes the sale." },
    ],
    benefits: [
      { title: "Protect your license", text: "Reduce the risk of fines or license problems from missed checks." },
      { title: "Train staff faster", text: "The system guides new cashiers through every restricted sale." },
      { title: "Consistent compliance", text: "Every shift follows the same rules, every time." },
    ],
    bestFor: ["liquor-stores", "smoke-vape-shops", "gas-stations", "bars"],
    image: IMG.checkout,
    imageAlt: "SellSync checkout screen ringing up a bottle of wine",
  },
  {
    slug: "offline-pos",
    group: "pos-checkout",
    icon: WifiOff,
    title: "Offline POS Functionality",
    text: "Keep selling when the internet drops. Sales sync automatically as soon as you are back online.",
    heroTitle: "Internet Down?",
    heroHighlight: "Keep Selling.",
    intro:
      "A dropped connection shouldn't mean a closed register. SellSync keeps checkout running offline and syncs every sale back to the cloud once you're connected again.",
    capabilities: [
      { title: "Checkout keeps working", text: "Cashiers continue ringing up sales while the connection is down." },
      { title: "Automatic sync", text: "Offline sales upload to the cloud as soon as the internet returns." },
      { title: "No lost sales", text: "Every transaction made offline is saved and included in your reports." },
      { title: "Clear status", text: "Staff can see when the register is offline and when it has synced." },
    ],
    steps: [
      { title: "Connection drops", text: "SellSync switches to offline mode so checkout can continue." },
      { title: "Sell as usual", text: "Sales are stored safely on the terminal in the meantime." },
      { title: "Back online", text: "Everything syncs to the cloud and your reports catch up automatically." },
    ],
    benefits: [
      { title: "No missed sales", text: "Customers never hear “our system is down.”" },
      { title: "Less stress", text: "Staff know exactly what to do when the internet fails." },
      { title: "Accurate books", text: "Offline sales still appear in your reports and inventory." },
    ],
    bestFor: ["gas-stations", "convenience-stores", "liquor-stores"],
    image: IMG.checkout,
    imageAlt: "SellSync POS terminal running the checkout",
  },

  /* -------------------------- Inventory & Purchasing ------------------------- */
  {
    slug: "real-time-inventory",
    group: "inventory-management",
    icon: Package,
    title: "Real-Time Inventory Management",
    text: "Stock levels update with every sale, return and delivery, so you always know what is on the shelf.",
    heroTitle: "Know Exactly What's on Your Shelves,",
    heroHighlight: "Right Now.",
    intro:
      "Every sale, return and delivery updates your stock instantly. No more end-of-week counts to find out what sold, and no more surprises when a customer asks for something you thought you had.",
    capabilities: [
      { title: "Live stock levels", text: "Quantities update the moment an item is sold, returned or received." },
      { title: "Organized catalog", text: "Group products by category, vendor and department to find anything fast." },
      { title: "Cost and value tracking", text: "See what your inventory cost and what it's worth at retail." },
      { title: "Stock adjustments", text: "Record damages, theft or counts so numbers stay accurate." },
    ],
    steps: [
      { title: "Add your products", text: "Import or create products with costs, prices and stock levels." },
      { title: "Sell and receive", text: "Sales lower stock and deliveries raise it, automatically." },
      { title: "Check anytime", text: "See current stock for any item on the terminal or in the back office." },
    ],
    benefits: [
      { title: "Fewer stock-outs", text: "Spot low items before customers notice empty shelves." },
      { title: "Less overstock", text: "Buy only what you need and free up cash." },
      { title: "Less shrink", text: "Accurate counts make missing stock easier to notice." },
    ],
    bestFor: ["grocery-stores", "convenience-stores", "general-retail"],
    image: IMG.inventory,
    imageAlt: "SellSync POS terminal showing the inventory item list",
  },
  {
    slug: "ai-invoice-scanning",
    group: "inventory-management",
    icon: Sparkles,
    title: "AI-Powered Invoice Scanning & Receiving",
    text: "Upload a vendor invoice and AI reads the items, quantities and costs, ready for you to approve into stock.",
    heroTitle: "Turn Vendor Invoices Into Stock",
    heroHighlight: "in Minutes, Not Hours.",
    intro:
      "Stop typing invoices line by line. Upload a vendor invoice and SellSync's AI reads the items, quantities and costs, matches them to your products, and waits for your approval.",
    capabilities: [
      { title: "Upload any invoice", text: "Upload a photo or file of the vendor invoice straight into SellSync." },
      { title: "AI reads every line", text: "Items, quantities and costs are pulled out automatically." },
      { title: "Matched to your products", text: "Lines are matched to items in your catalog for you to review." },
      { title: "Approve into stock", text: "Check the results, approve, and your inventory and costs update." },
    ],
    steps: [
      { title: "Upload the invoice", text: "Add the vendor invoice when the delivery arrives." },
      { title: "Review AI results", text: "See the items, quantities and costs SellSync found and matched." },
      { title: "Approve", text: "Confirm the invoice and stock is received in one step." },
    ],
    benefits: [
      { title: "Hours saved every week", text: "No more manual data entry for every delivery." },
      { title: "Fewer typing errors", text: "Costs and quantities come straight from the invoice." },
      { title: "Accurate margins", text: "Up-to-date costs mean your profit reports stay correct." },
    ],
    bestFor: ["liquor-stores", "grocery-stores", "smoke-vape-shops"],
    image: IMG.invoice,
    imageAlt: "SellSync POS terminal showing the AI invoice approval screen",
  },
  {
    slug: "purchase-ordering",
    group: "inventory-management",
    icon: ClipboardList,
    title: "Smart Purchase Ordering & Low-Stock Alerts",
    text: "Get alerted before items run out and build purchase orders from what is actually selling.",
    heroTitle: "Reorder the Right Products",
    heroHighlight: "Before You Run Out.",
    intro:
      "SellSync watches your stock and sales, warns you when items are running low, and helps you build purchase orders based on what actually sells.",
    capabilities: [
      { title: "Low-stock alerts", text: "Get notified when an item drops below the level you set." },
      { title: "Orders from real sales", text: "Build purchase orders based on how fast items are selling." },
      { title: "Per-vendor orders", text: "Group items by supplier so each order goes to the right vendor." },
      { title: "Track what's on order", text: "See open orders and what's still waiting to be received." },
    ],
    steps: [
      { title: "Set reorder levels", text: "Choose the minimum stock you want for each item." },
      { title: "Get alerted", text: "SellSync flags items that need reordering." },
      { title: "Create the order", text: "Build a purchase order for the vendor and receive it when it arrives." },
    ],
    benefits: [
      { title: "Shelves stay full", text: "Best sellers are reordered before they run out." },
      { title: "Smarter buying", text: "Order from data, not guesswork." },
      { title: "Less time ordering", text: "Purchase orders are ready in a few clicks." },
    ],
    bestFor: ["convenience-stores", "grocery-stores", "liquor-stores"],
    image: IMG.inventory,
    imageAlt: "SellSync POS terminal showing inventory levels",
  },
  {
    slug: "vendor-management",
    group: "inventory-management",
    icon: Truck,
    title: "Vendor Management",
    text: "Keep every supplier, their products, costs and order history together in one place.",
    heroTitle: "All Your Suppliers,",
    heroHighlight: "Organized in One Place.",
    intro:
      "Keep every vendor's contact details, products, costs and order history in SellSync, so ordering, receiving and comparing suppliers takes minutes instead of digging through paperwork.",
    capabilities: [
      { title: "Vendor profiles", text: "Store contact details and notes for every supplier." },
      { title: "Products by vendor", text: "See which items each vendor supplies and at what cost." },
      { title: "Order history", text: "Review past purchase orders and invoices for any vendor." },
      { title: "Connected to receiving", text: "Invoices and deliveries are linked to the right vendor automatically." },
    ],
    steps: [
      { title: "Add your vendors", text: "Create a profile for each supplier you buy from." },
      { title: "Link products", text: "Assign products and costs to their vendors." },
      { title: "Order and receive", text: "Purchase orders and invoices build each vendor's history over time." },
    ],
    benefits: [
      { title: "Faster ordering", text: "Everything you need for each vendor is in one place." },
      { title: "Better negotiations", text: "Cost history shows when prices go up." },
      { title: "Less paperwork", text: "No more hunting through files for old invoices." },
    ],
    bestFor: ["grocery-stores", "liquor-stores", "general-retail"],
    image: IMG.invoice,
    imageAlt: "SellSync POS terminal showing a vendor invoice",
  },

  /* ------------------------- Customers & Promotions ------------------------- */
  {
    slug: "loyalty-rewards",
    group: "loyalty-marketing",
    icon: Gift,
    title: "Customer Loyalty & Rewards",
    text: "Reward repeat shoppers with points and perks that keep them coming back to your store.",
    heroTitle: "Turn First-Time Shoppers Into",
    heroHighlight: "Loyal Regulars.",
    intro:
      "Give customers a reason to choose your store every time. SellSync rewards repeat shoppers with points and perks, right from the checkout screen.",
    capabilities: [
      { title: "Points on every purchase", text: "Customers earn points automatically when they buy." },
      { title: "Easy rewards at checkout", text: "Cashiers can apply rewards in a couple of taps." },
      { title: "Customer profiles", text: "Keep each customer's details and purchase history together." },
      { title: "Connected to marketing", text: "Use loyalty data in email workflows to bring customers back." },
    ],
    steps: [
      { title: "Add the customer", text: "Look up or create the customer at checkout." },
      { title: "Earn points", text: "Points are added automatically with each sale." },
      { title: "Redeem rewards", text: "Customers use their rewards on a future visit." },
    ],
    benefits: [
      { title: "More repeat visits", text: "Rewards give customers a reason to come back to you." },
      { title: "Know your best customers", text: "See who shops most and what they buy." },
      { title: "Compete with big chains", text: "Offer the rewards shoppers expect from larger stores." },
    ],
    bestFor: ["smoke-vape-shops", "liquor-stores", "general-retail", "nail-salons"],
    image: IMG.marketing,
    imageAlt: "SellSync POS terminal showing customer marketing workflows",
  },
  {
    slug: "promotions-discounts",
    group: "loyalty-marketing",
    icon: Percent,
    title: "Mix-and-Match Promotions & Discounts",
    text: "Run deals like “any 2 for $20” or multi-buy discounts that apply automatically at checkout.",
    heroTitle: "Promotions That",
    heroHighlight: "Apply Themselves.",
    intro:
      "Set up mix-and-match deals, multi-buy offers and discounts once, and SellSync applies them automatically at checkout. No codes to remember, no manual math at the counter.",
    capabilities: [
      { title: "Mix-and-match deals", text: "Create offers like “any 3 wines for $30” across a group of products." },
      { title: "Multi-buy discounts", text: "Reward customers for buying more, such as “buy 2, save $1.”" },
      { title: "Automatic at checkout", text: "Qualifying items get the discount without cashier input." },
      { title: "Scheduled promotions", text: "Plan deals for a weekend, a holiday or the whole month." },
    ],
    steps: [
      { title: "Create the deal", text: "Choose the products and the offer you want to run." },
      { title: "Set the dates", text: "Decide when the promotion starts and ends." },
      { title: "Let it run", text: "SellSync applies the discount whenever a customer qualifies." },
    ],
    benefits: [
      { title: "Bigger baskets", text: "Multi-buy offers encourage customers to add one more item." },
      { title: "No cashier errors", text: "Discounts are always applied correctly." },
      { title: "Clear results", text: "See how each promotion performed in your reports." },
    ],
    bestFor: ["grocery-stores", "convenience-stores", "liquor-stores", "nail-salons"],
    image: IMG.marketing,
    imageAlt: "SellSync POS terminal showing marketing and promotions",
  },

  /* ----------------------------- Team & Security ---------------------------- */
  {
    slug: "employee-time-clock",
    group: "team-security",
    icon: Clock,
    title: "Employee Management & Clock-In/Clock-Out",
    text: "Staff clock in and out on the POS, and you see the hours worked without a separate timesheet.",
    heroTitle: "Manage Your Team",
    heroHighlight: "Right From the Register.",
    intro:
      "Employees clock in and out on the same terminal they sell from. You see who worked when, and for how long, without paper timesheets or a separate app.",
    capabilities: [
      { title: "Clock-in on the POS", text: "Staff start and end their shifts right on the SellSync terminal." },
      { title: "Hours at a glance", text: "See hours worked by employee, day and week." },
      { title: "Employee profiles", text: "Keep every team member's details and role in one place." },
      { title: "Sales by employee", text: "See how each team member contributes to sales." },
    ],
    steps: [
      { title: "Add your team", text: "Create an employee profile and login for each staff member." },
      { title: "Clock in and out", text: "Staff clock in at the start of their shift and out at the end." },
      { title: "Review hours", text: "Check hours worked and sales by employee in the back office." },
    ],
    benefits: [
      { title: "No paper timesheets", text: "Hours are recorded automatically and accurately." },
      { title: "Easier payroll", text: "Hours worked are ready when you need them." },
      { title: "Clear accountability", text: "Know who was on shift at any time." },
    ],
    bestFor: ["gas-stations", "convenience-stores", "general-retail", "nail-salons"],
    image: IMG.dashboard,
    imageAlt: "SellSync POS terminal showing the admin dashboard",
  },
  {
    slug: "employee-permissions",
    group: "team-security",
    icon: ShieldCheck,
    title: "Employee Permissions & Security",
    text: "Decide exactly who can give discounts, issue refunds or open the cash drawer.",
    heroTitle: "The Right Access",
    heroHighlight: "for Every Role.",
    intro:
      "Give each employee only the access they need. Decide who can give discounts, process refunds, void items or open the cash drawer, and protect your store from costly mistakes.",
    capabilities: [
      { title: "Role-based access", text: "Set up roles such as cashier, supervisor and manager." },
      { title: "Control sensitive actions", text: "Limit discounts, refunds, voids and no-sale drawer opens." },
      { title: "Personal logins", text: "Every employee signs in as themselves, never with a shared account." },
      { title: "Back-office protection", text: "Keep reports and settings for the people who need them." },
    ],
    steps: [
      { title: "Create roles", text: "Define what each role is allowed to do." },
      { title: "Assign employees", text: "Give each team member the role that fits their job." },
      { title: "Stay protected", text: "SellSync blocks actions outside each employee's permissions." },
    ],
    benefits: [
      { title: "Less shrink", text: "Fewer unauthorized discounts, refunds and drawer opens." },
      { title: "Fewer mistakes", text: "New staff can't accidentally change important settings." },
      { title: "Peace of mind", text: "Your store is protected even when you're not there." },
    ],
    bestFor: ["gas-stations", "convenience-stores", "liquor-stores"],
    image: IMG.dashboardRight,
    imageAlt: "SellSync POS terminal showing the admin dashboard",
  },
  {
    slug: "cash-reconciliation",
    group: "team-security",
    icon: Calculator,
    title: "Cash Reconciliation & End-of-Day Reporting",
    text: "Count the drawer, compare it with expected cash and close the day with one clear report.",
    heroTitle: "Close Every Day",
    heroHighlight: "With a Drawer That Adds Up.",
    intro:
      "Count the cash drawer, compare it with what SellSync expected, and close the day with one clear report. Differences are easy to spot and easy to trace back to the right shift.",
    capabilities: [
      { title: "Guided drawer count", text: "Enter the cash in the drawer and SellSync does the math." },
      { title: "Expected vs. actual", text: "See instantly if the drawer is over or short." },
      { title: "Shift-by-shift closing", text: "Close out each cashier's shift as well as the whole day." },
      { title: "End-of-day report", text: "Sales, payments and cash totals summarized in one report." },
    ],
    steps: [
      { title: "Count the drawer", text: "At the end of the shift, count and enter the cash." },
      { title: "Compare", text: "SellSync compares your count with the expected amount." },
      { title: "Close the day", text: "Review the end-of-day report and close out." },
    ],
    benefits: [
      { title: "Faster closing", text: "Finish the day in minutes instead of adding up receipts." },
      { title: "Catch problems early", text: "Shortages are flagged while the shift is still fresh." },
      { title: "Cleaner books", text: "Daily totals are ready for your accountant." },
    ],
    bestFor: ["gas-stations", "convenience-stores", "liquor-stores", "bars"],
    image: IMG.checkout,
    imageAlt: "SellSync checkout screen with bill details and payment totals",
  },

  /* --------------------------- Reports & Analytics -------------------------- */
  {
    slug: "sales-profit-analytics",
    group: "reporting-analytics",
    icon: ChartColumn,
    title: "Sales, Profit & Inventory Analytics",
    text: "See sales, margins and stock value by item, category, employee or store, as it happens.",
    heroTitle: "Numbers That Tell You",
    heroHighlight: "What to Do Next.",
    intro:
      "SellSync turns every sale into clear insights: what's selling, what's making money, and what's sitting on the shelf. Make decisions from real numbers, not gut feeling.",
    capabilities: [
      { title: "Sales dashboards", text: "Today's sales, orders and trends at a glance." },
      { title: "Profit and margins", text: "See gross profit by item, category and store." },
      { title: "Best sellers and slow movers", text: "Know what to reorder and what to discount." },
      { title: "Inventory value", text: "Track the cost and retail value of your stock." },
    ],
    steps: [
      { title: "Sell as usual", text: "Every sale feeds your reports automatically." },
      { title: "Open the dashboard", text: "See sales, profit and trends for any date range." },
      { title: "Drill down", text: "Break results down by item, category, employee or store." },
    ],
    benefits: [
      { title: "Better margins", text: "Focus on the products that actually make money." },
      { title: "Smarter buying", text: "Reorder winners and cut slow movers." },
      { title: "Confident decisions", text: "Every choice is backed by real data." },
    ],
    bestFor: ["grocery-stores", "general-retail", "smoke-vape-shops"],
    image: IMG.reports,
    imageAlt: "SellSync POS terminal showing the reports and analytics screen",
  },
  {
    slug: "automated-reports",
    group: "reporting-analytics",
    icon: CalendarClock,
    title: "Automated Daily, Weekly & Monthly Reports",
    text: "The numbers that matter are prepared automatically every day, week and month, ready when you are.",
    heroTitle: "Your Reports,",
    heroHighlight: "Ready Before You Ask.",
    intro:
      "Daily, weekly and monthly summaries are prepared for you automatically. Open SellSync and the numbers you check most are already waiting.",
    capabilities: [
      { title: "Daily summaries", text: "Yesterday's sales, payments and top items, ready each morning." },
      { title: "Weekly and monthly views", text: "Spot trends over longer periods without building reports." },
      { title: "Consistent every time", text: "The same report format each period makes comparisons easy." },
      { title: "Export when needed", text: "Download reports for your accountant or business partners." },
    ],
    steps: [
      { title: "Run your store", text: "SellSync collects every sale and payment." },
      { title: "Reports are prepared", text: "Daily, weekly and monthly summaries are generated automatically." },
      { title: "Review and share", text: "Open, review and export the reports you need." },
    ],
    benefits: [
      { title: "Time saved", text: "No more building the same report by hand." },
      { title: "Never miss a trend", text: "Regular summaries make changes easy to spot." },
      { title: "Ready for your accountant", text: "Period totals are always at hand." },
    ],
    bestFor: ["general-retail", "grocery-stores", "gas-stations"],
    image: IMG.reports,
    imageAlt: "SellSync POS terminal showing the reports screen",
  },

  /* --------------------------- Multi-Store & Remote ------------------------- */
  {
    slug: "multi-store",
    group: "multi-store-management",
    icon: Building2,
    title: "Multi-Store Management",
    text: "Manage products, prices and stock for every location from a single account.",
    heroTitle: "Every Location,",
    heroHighlight: "One Account.",
    intro:
      "Add stores without adding complexity. Manage products, prices, stock and staff for every location from one SellSync account, and compare performance side by side.",
    capabilities: [
      { title: "All stores in one place", text: "Switch between locations or view them all together." },
      { title: "Shared products and prices", text: "Update a product once and roll it out to every store." },
      { title: "Stock by location", text: "See what each store has on hand." },
      { title: "Location-level reports", text: "Compare sales and profit across your locations." },
    ],
    steps: [
      { title: "Add a location", text: "Create a new store in your SellSync account." },
      { title: "Share your catalog", text: "Use your existing products and prices at the new store." },
      { title: "Manage centrally", text: "Track sales, stock and staff for every store from one dashboard." },
    ],
    benefits: [
      { title: "Grow without chaos", text: "Opening another store doesn't mean another system." },
      { title: "Consistent pricing", text: "Every location sells at the right price." },
      { title: "See the big picture", text: "Know which stores perform best and why." },
    ],
    bestFor: ["gas-stations", "grocery-stores", "convenience-stores"],
    image: IMG.locations,
    imageAlt: "SellSync POS terminal showing the store locations screen",
  },
  {
    slug: "remote-management",
    group: "multi-store-management",
    icon: Smartphone,
    title: "Remote Business Management",
    text: "Check sales, update prices and manage staff from your laptop or phone, wherever you are.",
    heroTitle: "Run Your Store",
    heroHighlight: "From Anywhere.",
    intro:
      "You don't have to be behind the counter to stay in control. Check sales, update prices and manage your team from a laptop or phone, wherever you are.",
    capabilities: [
      { title: "Live sales from anywhere", text: "See today's sales as they happen, from home or on the road." },
      { title: "Update products remotely", text: "Change prices and products without visiting the store." },
      { title: "Manage your team", text: "Add employees and adjust permissions from anywhere." },
      { title: "All locations, one login", text: "Check every store from the same account." },
    ],
    steps: [
      { title: "Sign in remotely", text: "Open SellSync on your laptop or phone." },
      { title: "Check in on the store", text: "See sales, stock and staff activity." },
      { title: "Make changes", text: "Update prices, products and settings, and they sync to the store." },
    ],
    benefits: [
      { title: "More freedom", text: "Step away from the store without losing control." },
      { title: "Faster decisions", text: "Fix pricing or stock issues the moment you see them." },
      { title: "Peace of mind", text: "Always know how your business is doing." },
    ],
    bestFor: ["gas-stations", "general-retail", "convenience-stores"],
    image: IMG.dashboardLeft,
    imageAlt: "SellSync POS terminal showing the admin dashboard",
  },
]

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "pos-checkout",
    tab: "Checkout & Payments",
    icon: Monitor,
    title: "Fast, Reliable Checkout",
    intro: "A cloud POS built to keep lines moving, take every kind of payment and keep selling even when the internet doesn't.",
    image: IMG.checkout,
    imageAlt: "SellSync POS terminal showing the seller checkout screen",
    features: ["cloud-pos", "payment-processing", "barcode-label-printing", "age-verification", "offline-pos"],
  },
  {
    id: "inventory-management",
    tab: "Inventory & Purchasing",
    icon: Package,
    title: "Inventory That Runs Itself",
    intro: "Know what you have, what is selling and what to reorder, with AI that turns vendor invoices into stock.",
    image: IMG.inventory,
    imageAlt: "SellSync POS terminal showing the inventory item list",
    features: ["real-time-inventory", "ai-invoice-scanning", "purchase-ordering", "vendor-management"],
  },
  {
    id: "loyalty-marketing",
    tab: "Customers & Promotions",
    icon: Gift,
    title: "Bring Customers Back",
    intro: "Reward loyal shoppers and run promotions that apply themselves at checkout, with no codes for cashiers to remember.",
    image: IMG.marketing,
    imageAlt: "SellSync POS terminal showing the email marketing workflows",
    features: ["loyalty-rewards", "promotions-discounts"],
  },
  {
    id: "team-security",
    tab: "Team & Security",
    icon: Users,
    title: "Control Your Team and Your Cash",
    intro: "Track hours, decide who can do what and close every day with a cash drawer that adds up.",
    image: IMG.dashboard,
    imageAlt: "SellSync POS terminal showing the admin dashboard",
    features: ["employee-time-clock", "employee-permissions", "cash-reconciliation"],
  },
  {
    id: "reporting-analytics",
    tab: "Reports & Analytics",
    icon: BarChart3,
    title: "Numbers You Can Act On",
    intro: "Clear sales, profit and inventory insights, plus reports that are ready on schedule without any setup each time.",
    image: IMG.reports,
    imageAlt: "SellSync POS terminal showing the reports and analytics screen",
    features: ["sales-profit-analytics", "automated-reports"],
  },
  {
    id: "multi-store-management",
    tab: "Multi-Store & Remote",
    icon: Building2,
    title: "Run Every Store from Anywhere",
    intro: "Manage all of your locations from one account, whether you are in the back office or on the road.",
    image: IMG.locations,
    imageAlt: "SellSync POS terminal showing the store locations screen",
    features: ["multi-store", "remote-management"],
  },
]

export const featurePath = (slug: string) => `/features/${slug}`
export const findFeature = (slug?: string) => FEATURES.find((f) => f.slug === slug)
export const featuresOf = (group: FeatureGroup) =>
  group.features.map((s) => findFeature(s)).filter((f): f is FeatureDetail => Boolean(f))
export const groupOf = (feature: FeatureDetail) => FEATURE_GROUPS.find((g) => g.id === feature.group)
export const TOTAL_FEATURES = FEATURES.length
