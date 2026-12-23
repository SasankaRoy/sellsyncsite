import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Cigarette, Fuel, Martini, Paintbrush, ShoppingBag, ShoppingCart, Store, Wine, type LucideIcon } from "lucide-react"
import { RetailStoreDemo, MODAL_CATEGORIES } from "@/components/ui/retail-store-demo"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"
import { findIndustry, industryPath } from "@/components/site/industries-data"
import { cn } from "@/lib/utils"

const ICONS: Record<string, LucideIcon> = {
  Liquor: Wine,
  Tobacco: Cigarette,
  "Convenience & Fuel": Fuel,
  "General Retail": ShoppingBag,
  Grocery: ShoppingCart,
  "Bars & Hospitality": Martini,
  "Beauty & Salons": Paintbrush,
}

// Detail pages each category links to.
const PAGES: Record<string, string[]> = {
  Liquor: ["liquor-stores"],
  Tobacco: ["smoke-vape-shops"],
  "Convenience & Fuel": ["convenience-stores", "gas-stations"],
  Grocery: ["grocery-stores"],
  "General Retail": ["general-retail"],
  "Bars & Hospitality": ["bars"],
  "Beauty & Salons": ["nail-salons"],
}

export default function IndustriesPage() {
  return (
    <SiteLayout
      title="Industries"
      description="SellSync POS is built for liquor stores, convenience stores, smoke and vape shops, grocery stores, gas stations, general retail, bars and nail salons."
    >
      <PageHero
        breadcrumb="Industries"
        eyebrow="Industries"
        title={
          <>
            A POS Tailored to <span className="text-brand-orange">the Way You Sell.</span>
          </>
        }
        description="Liquor stores, convenience stores, smoke and vape shops, grocery stores, gas stations, general retail, bars and nail salons: SellSync adapts to the way your industry works."
        secondaryAction={{ label: "Explore Features", to: "/features" }}
        image="https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0"
      />

      <RetailStoreDemo />

      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Solutions by industry"
            title="Purpose-Built for Your Kind of Store"
            description="Each industry gets the tools it needs, from age verification and case pricing to fast checkout and vendor receiving."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {MODAL_CATEGORIES.map((cat, index) => {
              const Icon = ICONS[cat.title] ?? Store
              return (
                <motion.article
                  key={cat.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (index % 4) * 0.06 }}
                  className={cn(
                    "brand-card flex h-full flex-col p-6 lg:col-span-2",
                    // Centre a short last row on large screens (3 cards per row).
                    MODAL_CATEGORIES.length % 3 === 1 && index === MODAL_CATEGORIES.length - 1 && "lg:col-start-3",
                    MODAL_CATEGORIES.length % 3 === 2 && index === MODAL_CATEGORIES.length - 2 && "lg:col-start-2",
                  )}
                >
                  <span className="brand-icon-tile">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-brand-ink">{cat.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {cat.items.split(",").map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-brand-line bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-muted"
                      >
                        {item.trim()}
                      </li>
                    ))}
                  </ul>
                  {(PAGES[cat.title] ?? []).length > 0 && (
                    <div className="mt-auto flex flex-col gap-1.5 pt-5">
                      {PAGES[cat.title].map((slug) => (
                        <Link
                          key={slug}
                          to={industryPath(slug)}
                          className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue hover:text-brand-navy"
                        >
                          {findIndustry(slug)?.name}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCTA className="bg-brand-soft" />
    </SiteLayout>
  )
}
