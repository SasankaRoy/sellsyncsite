import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calendar,
  Check,
  CirclePlay,
  Cloud,
  Fuel,
  Martini,
  Paintbrush,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  Star,
  Store,
  TrendingUp,
  Wine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DemoVideoDialog } from "@/components/site/demo-video";

/**
 * Landing-page hero, built to the SellSync hero design:
 * royal-blue hero with a monitor + hardware showcase, then an
 * "Industries We Serve" strip and a three-panel highlights row.
 * All dashboard figures are illustrative sample data.
 */

// Bright orange CTA from the design. The label is large bold text, so white
// on the darker half of the gradient stays above the WCAG AA large-text ratio.
const heroCta =
  "h-14 gap-3 rounded-[12px] border-0 bg-[linear-gradient(180deg,#FF851B_0%,#E8690C_55%,#B94700_100%)] px-7 text-[18px] font-bold text-white shadow-[0_10px_30px_-8px_rgba(255,133,27,0.7)] ring-1 ring-inset ring-white/20 hover:brightness-110 focus-visible:outline-brand-orange sm:h-16 sm:px-8 sm:text-[20px]";
const heroGhost =
  "h-14 gap-3 rounded-[12px] border-2 border-white/90 bg-white/5 px-7 text-[18px] font-bold text-white shadow-none backdrop-blur-sm hover:bg-white/15 hover:text-white sm:h-16 sm:px-8 sm:text-[20px]";

/* ------------------------------------------------------------------ */
/* Scaled canvas: draws a fixed-size design and scales it to its box.  */
/* ------------------------------------------------------------------ */

function ScaledCanvas({
  width,
  height,
  children,
  className,
}: {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Monitor dashboard                                                   */
/* ------------------------------------------------------------------ */

function DashboardScreen() {
  // Real screenshot of the SellSync admin dashboard (Sales page).
  return (
    <img
      src="/dashboard/sellsync-admin-sales-dashboard.webp"
      alt=""
      width={1600}
      height={907}
      {...{ fetchpriority: "high" }}
      className="h-full w-full rounded-[8px] bg-white object-cover object-left-top"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Countertop tablet checkout                                          */
/* ------------------------------------------------------------------ */

function TabletCheckout() {
  // Real screenshot of the SellSync seller checkout screen.
  return (
    <img
      src="/dashboard/sellsync-seller-checkout-cart.webp"
      alt=""
      width={1917}
      height={1079}
      className="h-full w-full rounded-[10px] bg-white object-cover object-left-top"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Device showcase (monitor + printer + scanner + tablet)              */
/* ------------------------------------------------------------------ */

export function HeroDeviceShowcase() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[880px] select-none">
      {/* soft light behind the devices */}
      <div className="pointer-events-none absolute -inset-10 bg-[radial-gradient(closest-side,rgba(255,255,255,0.28),transparent)]" />

      <ScaledCanvas width={1000} height={690}>
        {/* Monitor */}
        <div className="absolute left-[40px] top-0 h-[472px] w-[810px] rounded-[22px] bg-[linear-gradient(160deg,#1E2633,#0A0E15)] p-[14px] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.75)] ring-1 ring-white/15">
          <DashboardScreen />
        </div>
        {/* Stand */}
        <div className="absolute left-[385px] top-[470px] h-[110px] w-[120px] bg-[linear-gradient(90deg,#9AA3AF,#E5E7EB_45%,#C7CCD3_60%,#8B939E)] [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)]" />
        <div className="absolute left-[290px] top-[572px] h-[24px] w-[310px] rounded-[50%] bg-[linear-gradient(180deg,#E5E7EB,#9CA3AF)] shadow-[0_14px_24px_-8px_rgba(0,0,0,0.5)]" />

        {/* Receipt printer */}
        <img
          src="/hardware/thermal-receipt-printer-cutout.webp"
          alt=""
          className="absolute left-[-135px] top-[344px] w-[500px] drop-shadow-[0_20px_24px_rgba(0,0,0,0.45)]"
        />
        {/* Barcode scanner */}
        <img
          src="/hardware/wireless-barcode-scanner-cutout.webp"
          alt=""
          className="absolute left-[157px] top-[423px] w-[362px] drop-shadow-[0_20px_24px_rgba(0,0,0,0.45)]"
        />

        {/* Tablet terminal */}
        <div className="absolute left-[560px] top-[330px] w-[440px]">
          <div className="[transform:perspective(1400px)_rotateY(-16deg)_rotateZ(-3deg)]">
            <div className="h-[258px] rounded-[20px] bg-[linear-gradient(160deg,#2A3240,#0A0E15)] p-[12px] shadow-[0_30px_50px_-15px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
              <TabletCheckout />
            </div>
          </div>
          <div className="mx-auto -mt-2 h-[44px] w-[150px] bg-[linear-gradient(90deg,#1F2937,#4B5563_50%,#1F2937)] [clip-path:polygon(20%_0,80%_0,100%_100%,0_100%)]" />
          <div className="mx-auto flex h-[34px] w-[300px] items-center justify-center rounded-[10px] bg-[linear-gradient(180deg,#2A3240,#0A0E15)] text-[13px] font-bold tracking-wide text-white/90 shadow-[0_14px_24px_-8px_rgba(0,0,0,0.6)]">
            <ShoppingBasket className="mr-1.5 h-3.5 w-3.5 text-brand-sky" /> SELL SYNC
          </div>
        </div>
      </ScaledCanvas>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function HomeHero() {
  const [tourOpen, setTourOpen] = useState(false);
  return (
    <>
    <section id="hero" className="relative overflow-hidden bg-brand-blue pt-20 text-white">
      {/* Background: royal-blue field fading into a blurred store on the right */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(165deg,#0A66DD_0%,#0758C7_38%,#0646A8_68%,#0B2A4F_100%)]" />
        <img
          src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&q=40&w=1200"
          alt=""
          className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-60 blur-[3px] [mask-image:linear-gradient(to_right,transparent_0%,transparent_30%,black_70%)] lg:w-[70%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,88,199,0.85)_0%,rgba(7,88,199,0.55)_45%,rgba(7,70,168,0.25)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_420px_at_78%_45%,rgba(21,159,210,0.35),transparent_70%)]" />
        {/* white swoosh at the base, as in the design */}
        <svg
          className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path d="M0 100 L0 82 C 420 96, 900 70, 1440 18 L1440 100 Z" fill="#ffffff" />
        </svg>
      </div>

      <div className="brand-container relative grid grid-cols-1 items-center gap-10 pb-20 pt-10 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:pb-24 lg:pt-12 xl:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center rounded-full border-2 border-white/60 bg-brand-navy/20 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.07em] text-white backdrop-blur-sm sm:text-[15px]">
            The all-in-one cloud retail POS system
          </span>

          <h1 className="mt-6 text-[36px] font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[40px] xl:text-[50px] 2xl:text-[62px]">
            Run Your Store Smarter.
            <br className="hidden sm:block" /> Grow Your Business{" "}
            <span className="text-brand-orange">Faster.</span>
          </h1>

          <p className="mt-5 max-w-[640px] text-lg leading-[1.45] text-white/90 md:text-[22px]">
            A powerful retail POS system with inventory, ordering, reporting, customer loyalty, and
            more — built for modern retailers.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild className={heroCta}>
              <Link to="/demo">
                <Calendar className="h-6 w-6" />
                Book a Free Demo
              </Link>
            </Button>
            <Button type="button" className={heroGhost} onClick={() => setTourOpen(true)} aria-haspopup="dialog">
              <CirclePlay className="h-7 w-7" strokeWidth={1.75} aria-hidden />
              Watch 2-Min Demo
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {["Easy to Use", "Cloud-Based", "Built to Grow"].map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 text-lg font-medium text-white sm:text-[20px]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-orange text-white shadow-[0_4px_10px_-2px_rgba(255,133,27,0.6)]">
                  <Check className="h-4 w-4" strokeWidth={3.5} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        >
          <HeroDeviceShowcase />
        </motion.div>
      </div>
    </section>
    <DemoVideoDialog open={tourOpen} onOpenChange={setTourOpen} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Industries We Serve strip                                           */
/* ------------------------------------------------------------------ */

const INDUSTRIES = [
  {
    label: "Liquor Stores",
    to: "/industries/liquor-stores",
    icon: Wine,
    image:
      "https://images.unsplash.com/photo-1577695464142-e3a24f4e88f2?auto=format&q=70&w=600&h=300&fit=crop",
  },
  {
    label: "Convenience Stores",
    to: "/industries/convenience-stores",
    icon: Store,
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&q=70&w=600&h=300&fit=crop",
  },
  {
    label: "Smoke & Vape Shops",
    to: "/industries/smoke-vape-shops",
    icon: Cloud,
    image:
      "https://images.unsplash.com/photo-1768678217991-4b599f690dff?auto=format&q=70&w=600&h=300&fit=crop",
  },
  {
    label: "Grocery Stores",
    to: "/industries/grocery-stores",
    icon: ShoppingCart,
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&q=70&w=600&h=300&fit=crop",
  },
  {
    label: "Gas Stations",
    to: "/industries/gas-stations",
    icon: Fuel,
    image: "/industries/gas-station.webp",
  },
  {
    label: "General Retail",
    to: "/industries/general-retail",
    icon: ShoppingBag,
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&q=70&w=600&h=300&fit=crop",
  },
  {
    label: "Bars",
    to: "/industries/bars",
    icon: Martini,
    image:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&q=70&w=600&h=300&fit=crop",
  },
  {
    label: "Nail Salons",
    to: "/industries/nail-salons",
    icon: Paintbrush,
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&q=70&w=600&h=300&fit=crop",
  },
];

export function HomeIndustriesStrip() {
  return (
    <section aria-labelledby="industries-strip-title" className="bg-white">
      <div className="brand-container flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:gap-8">
        <div className="shrink-0">
          <h2
            id="industries-strip-title"
            className="text-[26px] font-extrabold leading-[1.1] text-brand-ink lg:text-[30px]"
          >
            Industries
            <br className="hidden lg:block" /> We Serve
          </h2>
          <svg aria-hidden="true" viewBox="0 0 160 12" className="mt-1 h-3 w-36 text-brand-orange">
            <path
              d="M2 9 C 50 2, 110 2, 158 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <ul className="no-scrollbar -mx-4 flex flex-1 snap-x gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 md:grid-cols-4">
          {INDUSTRIES.map(({ label, to, icon: Icon, image }) => (
            <li key={label} className="w-[220px] shrink-0 snap-start sm:w-auto">
              <Link
                to={to}
                className="group relative flex h-[88px] items-end overflow-hidden rounded-xl shadow-[0_8px_20px_-10px_rgba(7,28,53,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,28,53,0.15)_0%,rgba(7,28,53,0.85)_100%)]" />
                <span className="relative flex items-center gap-2 whitespace-nowrap px-3 pb-3 text-[15px] font-bold text-white 2xl:px-4 2xl:text-[16px]">
                  <Icon className="h-5 w-5 shrink-0 2xl:h-6 2xl:w-6" strokeWidth={1.75} />
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Highlights row: Drive more sales / Trusted / Ready to grow          */
/* ------------------------------------------------------------------ */

function LaptopChart() {
  return (
    <div aria-hidden="true" className="relative w-[120px] shrink-0">
      <div className="mx-auto h-[78px] w-[104px] rounded-t-lg border-[5px] border-brand-blue bg-white p-2">
        <div className="flex h-full items-end gap-1.5">
          {[30, 45, 40, 62, 85].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-sm bg-brand-blue"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <div className="h-[9px] w-full rounded-b-md bg-brand-navy" />
      <TrendingUp className="absolute -top-2 right-1 h-9 w-9 text-brand-orange" strokeWidth={3} />
    </div>
  );
}

export function HomeHighlights() {
  return (
    <section aria-label="Why retailers choose SellSync" className="bg-white">
      <div className="brand-container grid grid-cols-1 gap-4 pb-10 pt-2 2xl:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]">
        <div className="grid grid-cols-1 gap-6 rounded-2xl bg-brand-soft p-6 shadow-[0_6px_20px_-12px_rgba(7,28,53,0.35)] lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-0">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:pr-6">
            <LaptopChart />
            <h3 className="whitespace-nowrap text-[24px] font-extrabold leading-[1.15] text-brand-ink">
              Power Your Business
              <br /> with <span className="text-brand-orange">SellSync POS</span>
            </h3>
            <ul className="space-y-1.5 xl:ml-auto">
              {[
                "Faster checkout at every counter",
                "Accurate stock, fewer stockouts",
                "Rewards that bring customers back",
                "Real-time sales and profit reports",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 text-[15px] text-brand-ink">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-5 border-t border-brand-divider pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <ShieldCheck className="h-16 w-16 shrink-0 text-brand-blue" strokeWidth={1.75} />
            <div>
              <p className="text-[22px] font-extrabold leading-tight text-brand-ink">
                Loved by
                <br /> Store Owners
              </p>
              <div className="mt-1.5 flex gap-1" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              <p className="mt-1 text-[15px] text-brand-muted">4.9/5 Customer Rating</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 rounded-2xl bg-[#E8F1FC] p-6 shadow-[0_6px_20px_-12px_rgba(7,28,53,0.35)]">
          <Rocket className="h-12 w-12 shrink-0 text-brand-blue" strokeWidth={1.75} />
          <div>
            <h3 className="text-[22px] font-extrabold leading-tight text-brand-navy">
              See SellSync in Action
            </h3>
            <p className="mt-1 text-[15px] leading-snug text-brand-ink/80">
              Get a free, personalized walkthrough built around your store.
            </p>
            <Button
              asChild
              className={cn(heroCta, "mt-4 h-12 w-full px-6 text-[18px] sm:h-12 sm:text-[18px]")}
            >
              <Link to="/demo">
                <Calendar className="h-5 w-5" />
                Book a Free Demo
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
