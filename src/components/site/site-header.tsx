import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { ChevronRight, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LoginSidebar } from "@/components/ui/login-sidebar"
import { NAV_ITEMS, ctaButton, outlineButton } from "@/components/site/brand"
import { cn } from "@/lib/utils"

/** Brand header shared by the landing page and all menu pages. */
export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close the mobile menu after navigating.
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // Lock page scroll behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  const desktopLink = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative rounded-md px-3 py-2 text-[15px] font-semibold transition-colors hover:text-brand-blue",
      isActive
        ? "text-brand-blue after:absolute after:inset-x-3 after:-bottom-[22px] after:h-[3px] after:rounded-full after:bg-brand-blue"
        : "text-brand-ink",
    )

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full border-b border-brand-line bg-white transition-shadow duration-200",
          isScrolled && "shadow-[0_4px_16px_rgba(7,28,53,0.08)]",
        )}
      >
        <div className="brand-container flex h-20 items-center justify-between gap-6">
          <Link to="/" className="flex shrink-0 items-center" aria-label="SellSync home">
            <img src="/sellsynclogo.png" alt="SellSync" className="h-12 w-auto sm:h-14" />
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-1 xl:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={desktopLink}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <LoginSidebar
              variant="outline"
              className="h-11 rounded-[10px] border-brand-blue bg-white px-5 text-[15px] font-semibold text-brand-blue shadow-none hover:bg-brand-blue hover:text-white"
            />
            <Button asChild className={cn(ctaButton, "h-11 px-5 text-[15px]")}>
              <Link to="/demo">Book a Free Demo</Link>
            </Button>
          </div>

          <div className="ml-auto flex items-center gap-2 xl:hidden">
            <Button asChild className={cn(ctaButton, "hidden h-11 px-5 text-[15px] sm:inline-flex")}>
              <Link to="/demo">Book a Free Demo</Link>
            </Button>
            <button
              className="flex h-11 w-11 items-center justify-center rounded-[10px] text-brand-ink hover:bg-brand-soft"
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-white font-inter xl:hidden"
        >
          <div className="brand-container flex h-20 items-center justify-between border-b border-brand-line">
            <Link to="/" aria-label="SellSync home" onClick={() => setIsMenuOpen(false)}>
              <img src="/sellsynclogo.png" alt="SellSync" className="h-12 w-auto" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] hover:bg-brand-soft"
            >
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="brand-container grid gap-1 py-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between rounded-[10px] px-3 py-3 text-lg font-semibold hover:bg-brand-soft",
                    isActive ? "bg-brand-soft text-brand-blue" : "text-brand-ink",
                  )
                }
              >
                {item.label}
                <ChevronRight className="h-5 w-5 text-brand-blue" />
              </NavLink>
            ))}
            <div className="mt-4 flex flex-col gap-3 border-t border-brand-line pt-6">
              <LoginSidebar variant="outline" className={cn(outlineButton, "w-full")} />
              <Button asChild className={cn(ctaButton, "w-full")}>
                <Link to="/demo">Book a Free Demo</Link>
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </>
  )
}
