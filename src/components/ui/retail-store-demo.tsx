import {
  ContainerAnimated,
  ContainerStagger,
  GalleryGrid,
  GalleryGridCell,
} from "@/components/ui/cta-section-gallery"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  ShoppingCart,
  Store,
  Shirt,
  Zap,
  Wine,
  Sparkles,
  PawPrint,
  Scissors,
  Pill,
  Hammer,
  Utensils,
  BookOpen,
  Dumbbell,
  Gem,
  Sofa,
  Wrench,
  Gamepad2,
  Gift,
  Coffee,
  Cake,
  Music,
  Bike,
  Palette,
} from "lucide-react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// Industry images - POS system and store related
const INDUSTRY_IMAGES = [
  "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&h=400&fit=crop", // Clothing & Fashion
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop", // Grocery
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop", // Retail Store
  "https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmV0YWlsJTIwc3RvcmV8ZW58MHx8MHx8fDA%3D", // POS System (Hero)
]

const CATEGORIES = [
  { name: "Grocery Stores", icon: ShoppingCart },
  { name: "Convenience Stores", icon: Store },
  { name: "Clothing Stores", icon: Shirt },
  { name: "Electronics Stores", icon: Zap },
  { name: "Liquor Stores", icon: Wine },
  { name: "Beauty Salons", icon: Sparkles },
  { name: "Nail Salons", icon: Scissors },
  { name: "Barber Shops", icon: Scissors },
  { name: "Pet Stores", icon: PawPrint },
  { name: "Pharmacies", icon: Pill },
  { name: "Hardware Stores", icon: Hammer },
  { name: "Restaurants", icon: Utensils },
  { name: "Bookstores", icon: BookOpen },
  { name: "Sporting Goods", icon: Dumbbell },
  { name: "Jewelry Stores", icon: Gem },
  { name: "Furniture Stores", icon: Sofa },
  { name: "Auto Parts", icon: Wrench },
  { name: "Toy Stores", icon: Gamepad2 },
  { name: "Gift Shops", icon: Gift },
  { name: "Coffee Shops", icon: Coffee },
  { name: "Bakeries", icon: Cake },
  { name: "Music Stores", icon: Music },
  { name: "Bike Shops", icon: Bike },
  { name: "Art Supplies", icon: Palette },
]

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
    title: "Clothing",
    items: "Department Stores, Boutique Apparel, Custom Fashion, Shoe Stores, Accessories, Sportswear, Kids & Baby"
  },
  {
    title: "Convenience & Fuel",
    items: "Convenience Stores, Digital Food Menus, Fast Food Chains, Cafes, Bistros, Bakeries, Truck Stops, Delis"
  },
  {
    title: "Nightclub & Bar",
    items: "Events, Music Festivals, Lounges, Sports Bars, Pubs, Dance Clubs, Comedy Clubs"
  },
  {
    title: "Pet",
    items: "Pet Supply Stores, Pet eCommerce, Pet Feed Stores, Grooming Salons, Veterinary Clinics, Aquariums"
  },
  {
    title: "Salon & Spa",
    items: "Spas, Salons, Barbershops, Health & Beauty, Nail Salons, Massage Therapy, Tanning Salons"
  },
  {
    title: "Grocery",
    items: "Supermarkets, Farmers' Markets, Organic Food Stores, Specialty Grocers, Butchers, Seafood Markets"
  }
]

export const RetailStoreDemo = () => {
  return (
    <section className="brand-section bg-brand-soft font-inter">
      <div className="brand-container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <ContainerStagger>
          <ContainerAnimated>
            <span className="brand-eyebrow">Industries we serve</span>
          </ContainerAnimated>
          <ContainerAnimated>
            <h2 className="brand-h2 mt-4">Built for Every Type of Retail Store</h2>
          </ContainerAnimated>
          <ContainerAnimated>
            <p className="brand-lead mt-4">
              SellSync is engineered for versatility, serving a wide range of industries with tailored POS solutions for
              every retail niche.
            </p>
          </ContainerAnimated>
          <ContainerAnimated className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <div key={category.name} className="flex min-w-0 items-center gap-2">
                  <Icon className="h-5 w-5 shrink-0 text-brand-blue" />
                  <span className="text-[15px] font-medium text-brand-ink">{category.name}</span>
                </div>
              )
            })}
          </ContainerAnimated>
          <ContainerAnimated className="mt-8">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="h-12 gap-2 rounded-[10px] border border-brand-blue bg-white px-6 text-base font-semibold text-brand-blue shadow-none hover:bg-brand-blue hover:text-white">
                  View All Industries
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto rounded-[14px] bg-white font-inter">
                <DialogHeader>
                  <DialogTitle className="mb-4 text-center text-3xl font-bold text-brand-ink">Industries We Serve</DialogTitle>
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
          </ContainerAnimated>
        </ContainerStagger>

        <GalleryGrid>
          {INDUSTRY_IMAGES.map((imageUrl, index) => (
            <GalleryGridCell index={index} key={index} className="shadow-[0_16px_40px_-16px_rgba(7,28,53,0.35)]">
              <img
                className="size-full object-cover object-center"
                width="100%"
                height="100%"
                src={imageUrl}
                alt=""
                loading="lazy"
              />
            </GalleryGridCell>
          ))}
        </GalleryGrid>
      </div>
    </section>
  )
}
