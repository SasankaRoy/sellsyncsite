import type { ReactNode } from "react"
import { MotionConfig } from "framer-motion"
import { SiteHeader } from "@/components/site/site-header"
import { Footer } from "@/components/ui/footer"
import { useLocation } from "react-router-dom"
import SEO from "@/components/SEO"
import { getPageSeo } from "@/lib/page-seo"

/** Page shell for the landing page and every menu page: brand header, content, footer. */
export function SiteLayout({
  title,
  description,
  image,
  children,
}: {
  title?: string
  description?: string
  /** Optional share image for social previews. */
  image?: string
  children: ReactNode
}) {
  const { pathname } = useLocation()
  // Page-by-page SEO from src/lib/page-seo.ts wins over the title/description the page passes in.
  const seo = getPageSeo(pathname)
  const canonical = typeof window !== "undefined" ? `${window.location.origin}${pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname}` : undefined

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-clip bg-white font-inter text-brand-ink antialiased">
        <SEO
          title={seo?.title ?? title}
          fullTitle={!!seo}
          description={seo?.description ?? description}
          keywords={seo?.keywords}
          image={image}
          url={canonical}
        />
        <SiteHeader />
        <main className="w-full flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
