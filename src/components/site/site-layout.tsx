import type { ReactNode } from "react"
import { MotionConfig } from "framer-motion"
import { SiteHeader } from "@/components/site/site-header"
import { Footer } from "@/components/ui/footer"
import SEO from "@/components/SEO"

/** Page shell for the landing page and every menu page: brand header, content, footer. */
export function SiteLayout({
  title,
  description,
  children,
}: {
  title?: string
  description?: string
  children: ReactNode
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-white font-inter text-brand-ink antialiased">
        <SEO title={title} description={description} />
        <SiteHeader />
        <main className="w-full flex-1 overflow-x-hidden">{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
