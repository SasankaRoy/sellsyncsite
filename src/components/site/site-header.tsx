import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, Menu, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LoginSidebar } from "@/components/ui/login-sidebar"
import {
  NAV_MENU,
  SALES_PHONE,
  gradientCtaButton,
  outlineButton,
  type NavLinkItem,
  type NavMenuEntry,
} from "@/components/site/brand"
import { cn } from "@/lib/utils"

function isEntryActive(entry: NavMenuEntry, pathname: string) {
  const targets = [entry.to, ...(entry.children?.map((c) => c.to) ?? [])]
  return targets.some((t) => !t.includes("#") && t !== "/" && pathname === t)
}

/** A menu link: router Link for app routes, plain anchor for home-page hash targets. */
function MenuLink({ item, className, onNavigate }: { item: NavLinkItem; className?: string; onNavigate?: () => void }) {
  const content = (
    <>
      <span className="block text-[15px] font-semibold text-brand-ink">{item.label}</span>
      {item.description && <span className="mt-0.5 block text-[13px] text-brand-muted">{item.description}</span>}
    </>
  )
  return item.external ? (
    <a href={item.to} className={className} onClick={onNavigate}>{content}</a>
  ) : (
    <Link to={item.to} className={className} onClick={onNavigate}>{content}</Link>
  )
}

/* ----------------------------- Desktop dropdown ----------------------------- */

function DesktopMenuItem({ entry, pathname }: { entry: NavMenuEntry; pathname: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number>()
  const active = isEntryActive(entry, pathname)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const itemClass = cn(
    "flex items-center gap-1 rounded-md px-2.5 py-2 text-[16px] font-medium transition-colors hover:text-brand-blue 2xl:px-3 2xl:text-[17px]",
    active || open ? "text-brand-blue" : "text-brand-ink",
  )

  if (!entry.children) {
    return (
      <Link to={entry.to} className={itemClass} aria-current={active ? "page" : undefined}>
        {entry.label}
      </Link>
    )
  }

  const menuId = `nav-menu-${entry.label.toLowerCase()}`

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        window.clearTimeout(closeTimer.current)
        setOpen(true)
      }}
      onMouseLeave={() => {
        closeTimer.current = window.setTimeout(() => setOpen(false), 120)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        type="button"
        className={itemClass}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        {entry.label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} strokeWidth={2.5} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 pt-3"
          >
            <ul
              className={cn(
                "rounded-xl border border-brand-line bg-white p-2 shadow-[0_18px_40px_-12px_rgba(7,28,53,0.25)]",
                entry.children.length > 4 ? "grid w-[460px] grid-cols-2" : "w-[300px]",
              )}
            >
              {entry.children.map((child) => (
                <li key={child.label}>
                  <MenuLink
                    item={child}
                    onNavigate={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-soft"
                  />
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* --------------------------------- Header --------------------------------- */

/** Brand header shared by the landing page and all menu pages. */
export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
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

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full border-b border-brand-divider bg-white transition-shadow duration-200",
          isScrolled && "shadow-[0_4px_16px_rgba(7,28,53,0.08)]",
        )}
      >
        <div className="brand-container flex h-20 items-center gap-4 2xl:gap-6">
          <Link to="/" className="flex shrink-0 items-center" aria-label="SellSync home">
            <img src="/sellsynclogo.webp" alt="SellSync" className="h-12 w-auto sm:h-16 2xl:h-[70px]" />
          </Link>

          <span aria-hidden="true" className="hidden h-10 w-px bg-brand-divider xl:block" />

          <nav aria-label="Main" className="hidden items-center xl:flex">
            {NAV_MENU.map((entry) => (
              <DesktopMenuItem key={entry.label} entry={entry} pathname={pathname} />
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-3 xl:flex 2xl:gap-4">
            <a
              href={SALES_PHONE.href}
              className="hidden items-center gap-2 whitespace-nowrap text-[17px] font-semibold text-brand-ink transition-colors hover:text-brand-blue 2xl:flex"
            >
              <Phone className="h-5 w-5 fill-brand-navy text-brand-navy" />
              {SALES_PHONE.display}
            </a>
            <LoginSidebar
              variant="outline"
              className="h-11 rounded-[8px] border-[1.5px] border-brand-navy bg-white px-4 text-[16px] font-semibold text-brand-navy shadow-none hover:bg-brand-navy hover:text-white"
            />
            <Button asChild className={cn(gradientCtaButton, "h-11 px-5 text-[16px]")}>
              <Link to="/demo">Book a Free Demo</Link>
            </Button>
          </div>

          <div className="ml-auto flex items-center gap-2 xl:hidden">
            <Button asChild className={cn(gradientCtaButton, "hidden h-11 px-5 text-[15px] sm:inline-flex")}>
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
          <div className="brand-container flex h-20 items-center justify-between border-b border-brand-divider">
            <Link to="/" aria-label="SellSync home" onClick={closeMenu}>
              <img src="/sellsynclogo.webp" alt="SellSync" className="h-12 w-auto" />
            </Link>
            <button
              onClick={closeMenu}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] hover:bg-brand-soft"
            >
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="brand-container grid gap-1 py-6">
            {NAV_MENU.map((entry) => {
              const active = isEntryActive(entry, pathname)
              const rowClass = cn(
                "flex w-full items-center justify-between rounded-[10px] px-3 py-3 text-lg font-semibold hover:bg-brand-soft",
                active ? "text-brand-blue" : "text-brand-ink",
              )
              if (!entry.children) {
                return (
                  <Link key={entry.label} to={entry.to} onClick={closeMenu} className={rowClass}>
                    {entry.label}
                  </Link>
                )
              }
              const expanded = openGroup === entry.label
              return (
                <div key={entry.label}>
                  <button
                    type="button"
                    className={rowClass}
                    aria-expanded={expanded}
                    onClick={() => setOpenGroup(expanded ? null : entry.label)}
                  >
                    {entry.label}
                    <ChevronDown className={cn("h-5 w-5 text-brand-blue transition-transform", expanded && "rotate-180")} />
                  </button>
                  {expanded && (
                    <ul className="mb-2 ml-3 border-l-2 border-brand-divider pl-2">
                      {entry.children.map((child) => (
                        <li key={child.label}>
                          <MenuLink
                            item={child}
                            onNavigate={closeMenu}
                            className="block rounded-lg px-3 py-2.5 hover:bg-brand-soft"
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
            <div className="mt-4 flex flex-col gap-3 border-t border-brand-divider pt-6">
              <a
                href={SALES_PHONE.href}
                className="flex items-center justify-center gap-2 py-2 text-lg font-semibold text-brand-ink"
              >
                <Phone className="h-5 w-5 fill-brand-navy text-brand-navy" />
                {SALES_PHONE.display}
              </a>
              <LoginSidebar variant="outline" className={cn(outlineButton, "w-full")} />
              <Button asChild className={cn(gradientCtaButton, "h-12 w-full text-base")}>
                <Link to="/demo">Book a Free Demo</Link>
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </>
  )
}
