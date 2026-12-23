import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  Lock,
  Package,
  Plus,
  Settings,
  ShoppingCart,
  Users,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Hero visual for the landing page: a browser-framed SellSync app with three
 * switchable screens (admin dashboard, seller checkout, inventory), fronted by
 * real SellSync hardware photos. All figures are illustrative sample data.
 */

type ScreenKey = "admin" | "seller" | "inventory"

const SCREENS: { key: ScreenKey; label: string; path: string }[] = [
  { key: "admin", label: "Admin Dashboard", path: "dashboard" },
  { key: "seller", label: "Seller Checkout", path: "register" },
  { key: "inventory", label: "Inventory", path: "inventory" },
]

const SCREEN_SHOTS: Partial<Record<ScreenKey, string>> = {
  admin: "/dashboard/sellsync-admin-sales-dashboard.webp",
  seller: "/dashboard/sellsync-seller-checkout-cart.webp",
}

const SIDEBAR = [
  { icon: LayoutDashboard, label: "Dashboard", screen: "admin" as ScreenKey },
  { icon: ShoppingCart, label: "Sales", screen: "seller" as ScreenKey },
  { icon: ClipboardList, label: "Orders" },
  { icon: Package, label: "Inventory", screen: "inventory" as ScreenKey },
  { icon: Users, label: "Customers" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
]

/* ----------------------------- Screens ----------------------------- */

const STOCK = [
  { name: "Cola 12-pack", sku: "BEV-1012", qty: 148, status: "In stock" },
  { name: "Red Wine 750ml", sku: "WIN-0750", qty: 12, status: "Low" },
  { name: "Potato Chips", sku: "SNK-2201", qty: 96, status: "In stock" },
  { name: "Energy Drink", sku: "BEV-3307", qty: 0, status: "Out" },
  { name: "Coffee Beans", sku: "GRC-4410", qty: 54, status: "In stock" },
]

function InventoryScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold sm:text-base">Inventory</p>
        <span className="flex items-center gap-1 rounded-md bg-brand-blue px-2 py-1 text-[10px] font-semibold text-white">
          <Plus className="h-3 w-3" /> Add item
        </span>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-brand-orange/30 bg-brand-orange/10 px-3 py-2 text-[10px] text-brand-orange-darker">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
        2 items need reordering. Purchase order drafted automatically.
      </div>
      <div className="flex-1 overflow-hidden rounded-lg border border-brand-line">
        <div className="grid grid-cols-[1.6fr_1fr_0.6fr_0.8fr] bg-brand-soft px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wide text-brand-muted">
          <span>Product</span><span>SKU</span><span>Qty</span><span>Status</span>
        </div>
        {STOCK.map((row) => (
          <div key={row.sku} className="grid grid-cols-[1.6fr_1fr_0.6fr_0.8fr] items-center border-t border-brand-line px-3 py-[7px] text-[10px]">
            <span className="truncate font-semibold">{row.name}</span>
            <span className="text-brand-muted">{row.sku}</span>
            <span className="font-semibold">{row.qty}</span>
            <span
              className={cn(
                "w-fit rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
                row.status === "In stock" && "bg-emerald-100 text-emerald-800",
                row.status === "Low" && "bg-brand-orange/15 text-brand-orange-darker",
                row.status === "Out" && "bg-red-100 text-red-800",
              )}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------ Mockup ----------------------------- */

export function HeroPosMockup() {
  const [screen, setScreen] = useState<ScreenKey>("admin")
  const current = SCREENS.find((s) => s.key === screen)!

  return (
    <div className="relative mx-auto w-full max-w-[760px] pb-2 md:pb-24 lg:mr-0 lg:pb-28">
      {/* Screen switcher */}
      <div role="tablist" aria-label="SellSync screens" className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {SCREENS.map((s) => (
          <button
            key={s.key}
            role="tab"
            aria-selected={screen === s.key}
            onClick={() => setScreen(s.key)}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors sm:px-4 sm:text-sm",
              screen === s.key
                ? "bg-white text-brand-navy"
                : "border border-white/25 text-white/85 hover:border-white/60 hover:text-white",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Browser frame */}
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-[14px] bg-white text-brand-ink shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
      >
        <div className="flex items-center gap-3 border-b border-brand-line bg-[#EEF3F9] px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex flex-1 items-center gap-1.5 rounded-md bg-white px-3 py-1 text-[10px] text-brand-muted">
            <Lock className="h-2.5 w-2.5" /> app.sellsync.com/{current.path}
          </div>
        </div>

        {screen === "admin" || screen === "seller" ? (
          // Real screenshots of SellSync (admin dashboard, seller checkout); they have their own navigation.
          <motion.img
            key={screen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            src={SCREEN_SHOTS[screen]}
            alt=""
            width={1903}
            height={1079}
            className="block h-auto w-full sm:h-[340px] sm:object-cover sm:object-left-top"
          />
        ) : (
        <div className="flex h-[300px] sm:h-[340px]">
          <div className="hidden w-36 shrink-0 flex-col gap-1 bg-brand-navy p-3 text-[11px] text-white/75 sm:flex lg:hidden xl:flex">
            <div className="mb-3 flex items-center gap-2 px-2 pt-1 text-xs font-bold tracking-wide text-white">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-brand-orange text-[10px] text-brand-navy">S</span>
              SELLSYNC
            </div>
            {SIDEBAR.map(({ icon: Icon, label, screen: target }) => (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2 py-1.5",
                  target === screen && "bg-brand-blue font-semibold text-white",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </div>
            ))}
          </div>

          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {screen === "inventory" && <InventoryScreen />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        )}
      </div>

      {/* Floating sale notification */}
      <div
        aria-hidden="true"
        className="absolute -left-6 bottom-40 z-10 hidden items-center xl:flex gap-3 rounded-xl bg-white px-4 py-3 text-brand-ink shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] xl:-left-12"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-bold">Payment approved</p>
          <p className="text-[11px] text-brand-muted">Order #1042 · $20.05</p>
        </div>
      </div>

      {/* Real SellSync hardware in front of the screen */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-0 right-0 hidden items-end justify-between md:flex">
        <div className="-ml-10 flex items-end xl:-ml-16">
          <img src="/hardware/thermal-receipt-printer-cutout.webp" alt="" className="-ml-16 w-64 drop-shadow-[0_18px_24px_rgba(0,0,0,0.5)] lg:w-72" />
          <img src="/hardware/wireless-barcode-scanner-cutout.webp" alt="" className="-ml-24 w-48 drop-shadow-[0_18px_24px_rgba(0,0,0,0.5)] lg:w-56" />
        </div>
        <img src="/hardware/sellsync-pos-terminal-dashboard.webp" alt="" className="-mr-2 w-44 drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)] lg:w-48 xl:-mr-12 xl:w-56" />
      </div>
    </div>
  )
}
