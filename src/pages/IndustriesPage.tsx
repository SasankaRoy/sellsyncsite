import { motion } from "framer-motion"
import { Cigarette, Fuel, Martini, PawPrint, Shirt, ShoppingCart, Sparkles, Store, Wine, type LucideIcon } from "lucide-react"
import { RetailStoreDemo, MODAL_CATEGORIES } from "@/components/ui/retail-store-demo"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"

const ICONS: Record<string, LucideIcon> = {
  Liquor: Wine,
  Tobacco: Cigarette,
  Clothing: Shirt,
  "Convenience & Fuel": Fuel,
  "Nightclub & Bar": Martini,
  Pet: PawPrint,
  "Salon & Spa": Sparkles,
  Grocery: ShoppingCart,
}

export default function IndustriesPage() {
  return (
    <SiteLayout
      title="Industries"
      description="SellSync POS is built for every type of retail store: liquor, tobacco and vape, convenience and fuel, grocery, clothing, salons, pet stores and more."
    >
      <PageHero
        breadcrumb="Industries"
        eyebrow="Industries"
        title={
          <>
            A POS Tailored to <span className="text-brand-orange">the Way You Sell.</span>
          </>
        }
        description="Liquor stores, convenience and fuel, smoke and vape shops, grocery, apparel, salons and more: SellSync adapts to the workflows of your industry."
        secondaryAction={{ label: "Explore Features", to: "/features" }}
        image="https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=2000&auto=format&fit=crop&q=70&ixlib=rb-4.1.0"
      />

      <RetailStoreDemo />

      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="Solutions by industry"
            title="Purpose-Built for Your Kind of Store"
            description="Each industry gets the tools it needs, from age verification and case breaks to appointments and pet profiles."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MODAL_CATEGORIES.map((cat, index) => {
              const Icon = ICONS[cat.title] ?? Store
              return (
                <motion.article
                  key={cat.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (index % 4) * 0.06 }}
                  className="brand-card flex h-full flex-col p-6"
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
