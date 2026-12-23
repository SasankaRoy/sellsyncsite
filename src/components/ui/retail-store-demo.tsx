import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Calendar } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { gradientCtaButton, reveal } from "@/components/site/brand"
import { findIndustry, industryPath } from "@/components/site/industries-data"
import { cn } from "@/lib/utils"

/** Every business type SellSync covers, grouped. Also used by the Industries page. */
export const MODAL_CATEGORIES = [
  {
    title: "Liquor",
    items: "Breweries & Craft Beer Dealers, Wine Shops, Liquor Stores, Alcohol + Tobacco Combo Stores, Distilleries, Tasting Rooms"
  },
  {
    title: "Tobacco",
    items: "Cigar Lounges, Tobacco Outlets, CBD, Vape Shops, Hookah Lounges, Smoke Shops"
  },
  {
    title: "Convenience & Fuel",
    items: "Convenience Stores, Gas Stations, Truck Stops, Travel Centers, Delis, Bakeries"
  },
  {
    title: "General Retail",
    items: "Gift Shops, Hardware Stores, Pharmacies, Pet Stores, Dollar Stores, Specialty Shops"
  },
  {
    title: "Grocery",
    items: "Supermarkets, Farmers' Markets, Organic Food Stores, Specialty Grocers, Butchers, Seafood Markets"
  },
  {
    title: "Bars & Hospitality",
    items: "Bars, Pubs, Taprooms, Wine Bars, Cocktail Lounges, Brewpubs"
  },
  {
    title: "Beauty & Salons",
    items: "Nail Salons, Nail Bars, Manicure & Pedicure Studios, Beauty Salons with Retail, Spas with Retail"
  }
]

const itemsOf = (title: string) => MODAL_CATEGORIES.find((c) => c.title === title)?.items.split(",").map((s) => s.trim()) ?? []

const INDUSTRIES = [
  {
    name: "Liquor Stores",
    image: "https://images.unsplash.com/photo-1582819509237-d5b75f20ff7a?auto=format&q=70&w=700&h=520&fit=crop",
    description: "Age verification at checkout, case and bottle pricing, and fast scanning for busy weekend rushes.",
    businesses: itemsOf("Liquor"),
    slug: "liquor-stores",
  },
  {
    name: "Convenience Stores",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&q=70&w=700&h=520&fit=crop",
    description: "Grab-and-go checkout, cooler and shelf inventory, and shift-by-shift cash control.",
    businesses: findIndustry("convenience-stores")?.businesses ?? [],
    slug: "convenience-stores",
  },
  {
    name: "Grocery Stores",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&q=70&w=700&h=520&fit=crop",
    description: "Thousands of SKUs, produce and weighted items, vendor invoices and promotions, all kept in sync.",
    businesses: itemsOf("Grocery"),
    slug: "grocery-stores",
  },
  {
    name: "General Retail",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&q=70&w=700&h=520&fit=crop",
    description: "Products, loyalty and reporting for gift shops, hardware stores and specialty retailers.",
    businesses: findIndustry("general-retail")?.businesses ?? [],
    slug: "general-retail",
  },
  {
    name: "Gas Stations",
    image: "/industries/gas-station.webp",
    description: "Fast in-store checkout, age-restricted sales and shift-by-shift cash control for stations that never close.",
    businesses: findIndustry("gas-stations")?.businesses ?? [],
    slug: "gas-stations",
  },
  {
    name: "Bars",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&q=70&w=700&h=520&fit=crop",
    description: "Quick checkout for the busiest nights, ID checks on alcohol sales and liquor inventory you can trust.",
    businesses: findIndustry("bars")?.businesses ?? [],
    slug: "bars",
  },
  {
    name: "Nail Salons",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&q=70&w=700&h=520&fit=crop",
    description: "Services and retail in one sale, loyalty for regular clients and polish and supply inventory.",
    businesses: findIndustry("nail-salons")?.businesses ?? [],
    slug: "nail-salons",
  },
]

function IndustryCard({ industry, index }: { industry: (typeof INDUSTRIES)[number]; index: number }) {
  return (
    <Dialog>
      <motion.li
        {...reveal}
        transition={{ ...reveal.transition, delay: (index % 4) * 0.08 }}
        className="w-[calc(50%-6px)] sm:w-[calc(50%-10px)] lg:w-[calc(25%-18px)]"
      >
        <DialogTrigger asChild>
          <button
            type="button"
            className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white p-2 text-left sm:p-3 shadow-[0_12px_30px_-18px_rgba(7,28,53,0.35)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(7,88,199,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            aria-label={`${industry.name}: see details`}
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-brand-soft">
              <img
                src={industry.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col items-center px-1 pb-2 pt-3 text-center sm:px-2 sm:pb-3 sm:pt-5">
              <h3 className="flex flex-1 items-center text-[16px] font-extrabold leading-tight text-brand-navy sm:text-[20px] lg:text-[22px]">
                {industry.name}
              </h3>
              <span className="mt-3 flex h-9 w-9 items-center justify-center rounded-full sm:mt-5 sm:h-10 sm:w-10 border-2 border-brand-navy text-brand-navy transition-colors group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
              </span>
            </div>
          </button>
        </DialogTrigger>
      </motion.li>

      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto rounded-2xl bg-white p-0 font-inter">
        <img src={industry.image} alt="" loading="lazy" decoding="async" className="aspect-[16/7] w-full rounded-t-2xl object-cover" />
        <div className="p-6 sm:p-8">
          <DialogHeader className="text-left">
            <DialogTitle className="text-2xl font-extrabold text-brand-navy">{industry.name}</DialogTitle>
            <DialogDescription className="text-base leading-[1.5] text-brand-muted">{industry.description}</DialogDescription>
          </DialogHeader>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.06em] text-brand-ink">Popular with</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {industry.businesses.map((b) => (
              <li key={b} className="rounded-full border border-brand-line bg-brand-soft px-3 py-1 text-sm font-medium text-brand-ink">
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className={cn(gradientCtaButton, "h-12 px-6 text-base")}>
              <Link to="/demo">
                <Calendar className="h-5 w-5" />
                Book a Free Demo
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 gap-2 rounded-[10px] border-brand-blue px-6 text-base font-semibold text-brand-blue hover:bg-brand-blue hover:text-white"
            >
              <Link to={industryPath(industry.slug)}>
                Explore {industry.name}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** "Built for Your Industry": industry cards, each opening a details dialog. A short last row is centred. */
export const RetailStoreDemo = () => {
  return (
    <section className="brand-section bg-brand-soft font-inter">
      <div className="brand-container">
        <motion.div {...reveal} className="mx-auto max-w-3xl text-center">
          <h2 className="text-[32px] font-extrabold leading-tight tracking-tight text-brand-navy md:text-[44px]">
            Built for Your Industry
          </h2>
          <p className="mt-3 text-lg text-brand-ink md:text-[20px]">
            Tailored solutions for different types of retail businesses.
          </p>
        </motion.div>

        <ul className="mx-auto mt-10 flex max-w-[1320px] flex-wrap justify-center gap-3 sm:gap-5 md:mt-12 lg:gap-6">
          {INDUSTRIES.map((industry, index) => (
            <IndustryCard key={industry.name} industry={industry} index={index} />
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-2 text-base font-semibold text-brand-blue underline-offset-4 hover:underline"
              >
                View all industries we serve
                <ArrowRight className="h-5 w-5" />
              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto rounded-[14px] bg-white font-inter">
              <DialogHeader>
                <DialogTitle className="mb-4 text-center text-3xl font-bold text-brand-navy">Industries We Serve</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 gap-6 p-2 md:grid-cols-2 lg:grid-cols-3">
                {MODAL_CATEGORIES.map((cat) => (
                  <div key={cat.title} className="rounded-xl border border-brand-line p-5">
                    <h3 className="text-lg font-bold text-brand-blue">{cat.title}</h3>
                    <p className="mt-1 text-sm leading-[1.5] text-brand-muted">{cat.items}</p>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  )
}
