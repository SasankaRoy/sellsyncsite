import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, BookOpen, CalendarCheck, Check, CircleHelp, Clock, ListVideo, Maximize, Play } from "lucide-react"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"
import { DEMO_VIDEO } from "@/components/site/demo-video-data"

/**
 * Video tutorials. To publish a video, give it ONE source:
 *   src:       a video file, e.g. "/videos/first-sale.mp4" (put the file in public/videos)
 *   youtubeId: the id from a YouTube link, e.g. "dQw4w9WgXcQ" from youtube.com/watch?v=dQw4w9WgXcQ
 * Videos without a source show as "Coming soon". `duration` is optional, e.g. "4:12".
 */

type Category = "Getting Started" | "Checkout" | "Inventory" | "Marketing" | "Reports" | "Multi-Store" | "Hardware"

type Tutorial = {
  id: string
  title: string
  category: Category
  summary: string
  learn: string[]
  poster: string
  /** Device photos (transparent PNG) are centred instead of cropped. */
  posterFit?: "cover" | "contain"
  src?: string
  youtubeId?: string
  duration?: string
  related: { label: string; to: string }
}

const TUTORIALS: Tutorial[] = [
  {
    id: "getting-started-tour",
    title: "Getting Started: A Tour of SellSync",
    category: "Getting Started",
    summary: "A quick walk through the SellSync dashboard so you know where everything lives before your first day.",
    learn: ["Find your way around the menu", "Read the sales overview on the dashboard", "Where to find settings, users and reports"],
    poster: "/dashboard/sellsync-admin-sales-dashboard.webp",
    src: DEMO_VIDEO.src,
    duration: DEMO_VIDEO.duration,
    related: { label: "Getting Started guide", to: "/user-guides#getting-started" },
  },
  {
    id: "first-sale",
    title: "Ringing Up Your First Sale",
    category: "Checkout",
    summary: "Scan items, apply a discount, take payment and print a receipt, all from the checkout screen.",
    learn: ["Add items by scan or search", "Change quantities and apply discounts", "Take payment and print the receipt"],
    poster: "/dashboard/sellsync-seller-checkout-cart.webp",
    related: { label: "Cloud-Based POS", to: "/features/cloud-pos" },
  },
  {
    id: "product-shortcuts",
    title: "Speed Up Checkout with Product Shortcuts",
    category: "Checkout",
    summary: "Put your best sellers one tap away so busy counters move faster.",
    learn: ["Create shortcut buttons for top items", "Organize shortcuts for your counter", "Sell a shortcut item in one tap"],
    poster: "/dashboard/sellsync-seller-checkout-shortcuts.webp",
    related: { label: "Daily Operations guide", to: "/user-guides#daily-operations" },
  },
  {
    id: "add-products",
    title: "Adding Products and Managing Inventory",
    category: "Inventory",
    summary: "Add products with barcodes, prices and stock levels, then keep counts accurate as you sell.",
    learn: ["Add a product with its barcode and price", "Set stock levels and low-stock alerts", "Search and edit your item list"],
    poster: "/dashboard/sellsync-inventory-items-list.webp",
    related: { label: "Real-Time Inventory", to: "/features/real-time-inventory" },
  },
  {
    id: "ai-invoice",
    title: "Receiving Stock with AI Invoice Scanning",
    category: "Inventory",
    summary: "Upload a vendor invoice and let SellSync match the items, quantities and costs for your approval.",
    learn: ["Upload an invoice as a photo or file", "Review the items SellSync matched", "Approve the invoice into stock"],
    poster: "/dashboard/sellsync-ai-invoice-approval.webp",
    related: { label: "AI Invoice Scanning", to: "/features/ai-invoice-scanning" },
  },
  {
    id: "email-workflows",
    title: "Setting Up Email Marketing Workflows",
    category: "Marketing",
    summary: "Welcome new customers, thank them after a purchase and win back regulars automatically.",
    learn: ["Choose a ready-made workflow", "Set the trigger and write the email", "Track subscribers and open rates"],
    poster: "/dashboard/sellsync-email-workflows.webp",
    related: { label: "Loyalty & Rewards", to: "/features/loyalty-rewards" },
  },
  {
    id: "reports",
    title: "Reading Your Sales and Profit Reports",
    category: "Reports",
    summary: "Find your sales, profit and best sellers for any day, week or month, and export what you need.",
    learn: ["Pick a report and a date range", "Read sales, cost and profit totals", "Spot your best and slowest sellers"],
    poster: "/dashboard/sellsync-reports-analytics.webp",
    related: { label: "Sales & Profit Analytics", to: "/features/sales-profit-analytics" },
  },
  {
    id: "locations",
    title: "Managing Multiple Store Locations",
    category: "Multi-Store",
    summary: "Add a new location and see every store's performance from one account.",
    learn: ["Add and name a new location", "Switch between stores", "Compare results across locations"],
    poster: "/dashboard/sellsync-locations.webp",
    related: { label: "Multi-Store Management", to: "/features/multi-store" },
  },
  {
    id: "hardware-setup",
    title: "Hardware Setup: Terminal, Printer and Scanner",
    category: "Hardware",
    summary: "Unbox and connect your SellSync terminal, receipt printer, barcode scanner and cash drawer.",
    learn: ["Place and power on the terminal", "Connect the printer, scanner and cash drawer", "Print a test receipt"],
    poster: "/hardware/sellsync-pos-terminal-dashboard-front.webp",
    posterFit: "contain",
    related: { label: "Hardware Setup guide", to: "/user-guides#hardware-setup" },
  },
]

const CATEGORIES: ("All" | Category)[] = ["All", ...Array.from(new Set(TUTORIALS.map((t) => t.category)))]

const hasSource = (t: Tutorial) => Boolean(t.src || t.youtubeId)

function Poster({ tutorial, className }: { tutorial: Tutorial; className?: string }) {
  const contain = tutorial.posterFit === "contain"
  return (
    <div className={cn("relative overflow-hidden bg-brand-navy", className)}>
      {contain && <div className="pointer-events-none absolute -right-16 -top-16 h-2/3 w-2/3 rounded-full bg-brand-blue/40 blur-3xl" />}
      <img
        src={tutorial.poster}
        alt=""
        loading="lazy"
        className={cn("relative h-full w-full", contain ? "object-contain p-[6%]" : "object-cover object-left-top")}
      />
    </div>
  )
}

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

function VideoPlayer({ tutorial }: { tutorial: Tutorial }) {
  const [playing, setPlaying] = useState(false)
  const [wantFullscreen, setWantFullscreen] = useState(false)
  const videoRef = useRef<FullscreenVideo>(null)
  const available = hasSource(tutorial)

  const enterFullscreen = (video: FullscreenVideo) => {
    void video.play().catch(() => {})
    if (video.requestFullscreen) void video.requestFullscreen().catch(() => {})
    else video.webkitEnterFullscreen?.() // iPhone Safari
  }

  const watchFullscreen = () => {
    if (playing && videoRef.current) enterFullscreen(videoRef.current)
    else {
      setPlaying(true)
      setWantFullscreen(true)
    }
  }

  // The <video> only exists once playback starts, so go full screen right after it mounts.
  useEffect(() => {
    if (playing && wantFullscreen && videoRef.current) {
      enterFullscreen(videoRef.current)
      setWantFullscreen(false)
    }
  }, [playing, wantFullscreen])

  const fullscreenBar = tutorial.src ? (
    <div className="mt-3 flex items-center justify-between gap-3">
      <p className="text-[13px] text-brand-muted">Tip: double-click the video to switch full screen on or off.</p>
      <button
        type="button"
        onClick={watchFullscreen}
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-2 text-[14px] font-semibold text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
      >
        <Maximize className="h-4 w-4" aria-hidden />
        Watch in full screen
      </button>
    </div>
  ) : null

  if (playing && tutorial.youtubeId) {
    return (
      <iframe
        className="aspect-video w-full rounded-2xl bg-black"
        src={`https://www.youtube-nocookie.com/embed/${tutorial.youtubeId}?autoplay=1&rel=0`}
        title={tutorial.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    )
  }

  if (playing && tutorial.src) {
    return (
      <div>
        <video
          ref={videoRef}
          className="aspect-video w-full rounded-2xl bg-black"
          src={tutorial.src}
          poster={tutorial.posterFit === "contain" ? undefined : tutorial.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          onDoubleClick={(e) => {
            const video = e.currentTarget as FullscreenVideo
            if (document.fullscreenElement) void document.exitFullscreen()
            else enterFullscreen(video)
          }}
        >
          Your browser does not support video playback.
        </video>
        {fullscreenBar}
      </div>
    )
  }

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-[0_30px_70px_-35px_rgba(7,28,53,0.7)]">
        <Poster tutorial={tutorial} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/35 to-brand-navy/10" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
          {available ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-brand-orange to-brand-orange-dark text-white shadow-[0_12px_30px_-8px_rgba(255,133,27,0.8)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-20 sm:w-20"
              aria-label={`Play video: ${tutorial.title}`}
            >
              <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" aria-hidden />
            </button>
          ) : (
            <>
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-sm sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 sm:h-9 sm:w-9" aria-hidden />
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm">
                Video coming soon
              </span>
            </>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
          <p className="text-left text-[15px] font-semibold text-white sm:text-lg">{tutorial.title}</p>
          {tutorial.duration && (
            <span className="flex shrink-0 items-center gap-1 rounded-md bg-black/50 px-2 py-0.5 text-[13px] font-medium text-white">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {tutorial.duration}
            </span>
          )}
        </div>
      </div>
      {fullscreenBar}
    </div>
  )
}

export default function VideoTutorialsPage() {
  const [params, setParams] = useSearchParams()
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All")
  const playerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)

  const current = useMemo(() => TUTORIALS.find((t) => t.id === params.get("v")) ?? TUTORIALS[0], [params])
  const list = category === "All" ? TUTORIALS : TUTORIALS.filter((t) => t.category === category)

  const select = (id: string) => {
    setParams({ v: id }, { replace: true, preventScrollReset: true })
    if (window.matchMedia("(max-width: 1023px)").matches) {
      playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  // Keep the selected video visible inside the playlist (scrolls the list only, never the page).
  useEffect(() => {
    const listEl = listRef.current
    const item = document.getElementById(`tutorial-${current.id}`)
    if (!listEl || !item) return
    const top = item.offsetTop
    const bottom = top + item.offsetHeight
    if (top < listEl.scrollTop) listEl.scrollTop = top - 8
    else if (bottom > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = bottom - listEl.clientHeight + 8
  }, [current.id, category])

  return (
    <SiteLayout
      title="Video Tutorials"
      description="Watch step-by-step SellSync video tutorials: checkout, inventory, AI invoice scanning, marketing, reports, multi-store and hardware setup."
    >
      <PageHero
        breadcrumb="Video Tutorials"
        eyebrow="Resources"
        title={
          <>
            Learn SellSync, <span className="text-brand-orange">One Video at a Time.</span>
          </>
        }
        description="Short, step-by-step videos that show you how to set up your store, sell faster and get more out of SellSync."
        secondaryAction={{ label: "Read the User Guides", to: "/user-guides" }}
      />

      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          {/* Category filter */}
          <div role="group" aria-label="Filter videos by topic" className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {CATEGORIES.map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue",
                    active ? "border-brand-navy bg-brand-navy text-white" : "border-brand-line bg-white text-brand-ink hover:border-brand-blue hover:text-brand-blue",
                  )}
                >
                  {c === "All" ? "All videos" : c}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
            {/* Player and details */}
            <div ref={playerRef} className="scroll-mt-28">
              <VideoPlayer key={current.id} tutorial={current} />

              <div className="mt-6 rounded-2xl border border-brand-line bg-white p-6 sm:p-8">
                <span className="inline-flex rounded-full bg-brand-orange/10 px-3 py-1 text-[13px] font-semibold text-brand-orange-dark">
                  {current.category}
                </span>
                <h2 className="mt-3 text-[24px] font-extrabold leading-tight text-brand-navy md:text-[28px]">{current.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-brand-muted">{current.summary}</p>

                <h3 className="mt-6 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-navy">What you'll learn</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {current.learn.map((item) => (
                    <li key={item} className="flex items-start gap-2 rounded-xl bg-brand-soft p-3 text-[14px] font-medium text-brand-ink">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-sky/15 text-brand-blue">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  to={current.related.to}
                  className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue hover:underline"
                >
                  Related: {current.related.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>

            {/* Playlist */}
            <aside aria-label="Video playlist" className="lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-brand-line bg-white">
                <div className="flex items-center justify-between border-b border-brand-divider px-5 py-4">
                  <p className="flex items-center gap-2 font-semibold text-brand-navy">
                    <ListVideo className="h-5 w-5 text-brand-blue" aria-hidden />
                    Playlist
                  </p>
                  <span className="text-[13px] text-brand-muted">
                    {list.length} {list.length === 1 ? "video" : "videos"}
                  </span>
                </div>
                <ol ref={listRef} className="relative max-h-[560px] space-y-1 overflow-y-auto p-2">
                  {list.map((t) => {
                    const active = t.id === current.id
                    return (
                      <li key={t.id} id={`tutorial-${t.id}`}>
                        <button
                          type="button"
                          onClick={() => select(t.id)}
                          aria-current={active ? "true" : undefined}
                          className={cn(
                            "flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue",
                            active ? "bg-brand-blue/10" : "hover:bg-brand-soft",
                          )}
                        >
                          <span className="relative block aspect-video w-28 shrink-0 overflow-hidden rounded-lg">
                            <Poster tutorial={t} className="absolute inset-0" />
                            <span className="absolute inset-0 flex items-center justify-center bg-brand-navy/30">
                              <Play className="ml-0.5 h-5 w-5 fill-white text-white" aria-hidden />
                            </span>
                          </span>
                          <span className="min-w-0">
                            <span className={cn("block text-[14px] font-semibold leading-snug", active ? "text-brand-blue" : "text-brand-navy")}>
                              {t.title}
                            </span>
                            <span className="mt-1 flex flex-wrap items-center gap-x-2 text-[12px] text-brand-muted">
                              {t.category}
                              <span aria-hidden>·</span>
                              {hasSource(t) ? t.duration ?? "Watch now" : "Coming soon"}
                            </span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="brand-section bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="More Help"
            title="Prefer to Read or Talk It Through?"
            description="Every video has a written guide, and our team is happy to walk you through SellSync live."
          />
          <motion.ul {...reveal} className="grid gap-5 md:grid-cols-3">
            {[
              { icon: BookOpen, title: "User Guides", text: "Step-by-step written guides for setup, hardware and daily use.", to: "/user-guides", cta: "Read the guides" },
              { icon: CircleHelp, title: "FAQ", text: "Quick answers about pricing, hardware, security and support.", to: "/faq", cta: "Browse questions" },
              { icon: CalendarCheck, title: "Live Walkthrough", text: "Book a free demo and see SellSync set up for your store.", to: "/demo", cta: "Book a free demo" },
            ].map(({ icon: Icon, title, text, to, cta }) => (
              <li key={title}>
                <Link
                  to={to}
                  className="group flex h-full flex-col rounded-2xl border border-brand-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-[0_22px_44px_-22px_rgba(7,88,199,0.4)]"
                >
                  <span className="brand-icon-tile">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="mt-4 text-lg font-semibold text-brand-navy group-hover:text-brand-blue">{title}</span>
                  <span className="mt-2 flex-1 text-[15px] leading-relaxed text-brand-muted">{text}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue">
                    {cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      <FinalCTA />
    </SiteLayout>
  )
}
