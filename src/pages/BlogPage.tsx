import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowRight,
  BookOpen,
  Clock,
  GitCompareArrows,
  LifeBuoy,
  Megaphone,
  Monitor,
  PlayCircle,
  Search,
  X,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { FinalCTA } from "@/components/site/sections"
import { gradientCtaButton, reveal } from "@/components/site/brand"
import { BLOG_CATEGORIES, BLOG_POSTS, CATEGORY_STYLE, type BlogCategory } from "@/components/site/blog-data"
import { BlogCard } from "@/components/site/blog-card"
import { cn } from "@/lib/utils"

const RESOURCES: { icon: LucideIcon; title: string; text: string; to: string }[] = [
  { icon: BookOpen, title: "User Guides", text: "Step-by-step setup and how-to guides.", to: "/user-guides" },
  { icon: PlayCircle, title: "Video Tutorials", text: "Short videos that show SellSync in action.", to: "/video-tutorials" },
  { icon: LifeBuoy, title: "Help Center", text: "Answers to the most common questions.", to: "/faq" },
  { icon: Megaphone, title: "What's New", text: "The latest features and improvements.", to: "/whats-new" },
  { icon: GitCompareArrows, title: "Compare POS Systems", text: "See how SellSync stacks up.", to: "/compare" },
  { icon: Monitor, title: "POS Hardware", text: "Terminals, scanners and bundles.", to: "/hardware" },
]

export default function BlogPage() {
  const [category, setCategory] = useState<BlogCategory | "All">("All")
  const [query, setQuery] = useState("")
  const [featured] = BLOG_POSTS
  const filtering = category !== "All" || query.trim() !== ""

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BLOG_POSTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q)),
    ).filter((p) => filtering || p !== featured)
  }, [category, query, filtering, featured])

  const clear = () => {
    setCategory("All")
    setQuery("")
  }

  return (
    <SiteLayout
      title="Blog & Resource Center"
      description="Retail tips, how-to guides and SellSync resources for liquor, convenience, smoke and gas station store owners."
    >
      <PageHero
        breadcrumb="Blog & Resources"
        eyebrow="Retail POS Guides & Resources"
        title={
          <>
            Tips and Guides to <span className="text-brand-orange">Run a Better Store.</span>
          </>
        }
        description="Practical retail POS guides and inventory tips for independent retailers, plus every SellSync guide, video and update in one place."
        secondaryAction={{ label: "Browse User Guides", to: "/user-guides" }}
        image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&q=60&w=1600"
      />

      {/* Resource hub */}
      <section className="bg-brand-soft py-14 md:py-16">
        <div className="brand-container">
          <motion.h2 {...reveal} className="text-center text-2xl font-bold text-brand-navy md:text-[28px]">
            Find What You Need
          </motion.h2>
          <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.map((r, i) => (
              <motion.div key={r.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }}>
                <Link
                  to={r.to}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-brand-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-[0_18px_40px_-28px_rgba(7,28,53,0.5)]"
                >
                  <span className="brand-icon-tile transition-colors group-hover:bg-brand-blue group-hover:text-white">
                    <r.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[17px] font-bold text-brand-navy">{r.title}</span>
                    <span className="mt-0.5 block text-[14px] text-brand-muted">{r.text}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand-blue" aria-hidden />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured article */}
      <section className="brand-section bg-white pb-0 md:pb-0">
        <div className="brand-container">
          <motion.article
            {...reveal}
            className="mx-auto grid max-w-6xl overflow-hidden rounded-[24px] border border-brand-line bg-white shadow-[0_24px_60px_-34px_rgba(7,28,53,0.45)] lg:grid-cols-2"
          >
            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-brand-navy p-8">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="relative w-full max-w-[480px] rounded-lg drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-brand-muted">
                <span className="rounded-full bg-brand-orange px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wide text-white">Featured</span>
                <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wide", CATEGORY_STYLE[featured.category])}>
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  {featured.readMinutes} min read
                </span>
              </div>
              <h2 className="mt-4 text-[26px] font-extrabold leading-[1.2] tracking-tight text-brand-navy md:text-[34px]">{featured.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-brand-muted md:text-[17px]">{featured.excerpt}</p>
              <Button asChild className={cn(gradientCtaButton, "mt-8 h-12 self-start px-6 text-base")}>
                <Link to={`/blog/${featured.slug}`}>
                  Read the article
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.article>
        </div>
      </section>

      {/* All articles */}
      <section id="articles" className="brand-section scroll-mt-20 bg-white">
        <div className="brand-container">
          <SectionHeader
            eyebrow="The SellSync blog"
            title="Latest Articles"
            description="Ideas on inventory, compliance, marketing and running a smoother store."
            className="mb-8 md:mb-10"
          />

          <div className="mx-auto mb-10 flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter articles by topic" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
              {(["All", ...BLOG_CATEGORIES] as const).map((c) => {
                const selected = category === c
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCategory(c)}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                      selected ? "border-brand-navy bg-brand-navy text-white" : "border-brand-line bg-white text-brand-ink hover:border-brand-blue hover:text-brand-blue",
                    )}
                  >
                    {c === "All" ? "All topics" : c}
                  </button>
                )
              })}
            </div>
            <label className="relative block w-full lg:w-[300px]">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-muted" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                className="h-12 w-full rounded-[10px] border border-brand-line bg-white pl-11 pr-4 text-[15px] text-brand-ink placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </label>
          </div>

          <p className="sr-only" aria-live="polite">
            {posts.length} {posts.length === 1 ? "article" : "articles"} found
          </p>

          {posts.length > 0 ? (
            <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence initial={false}>
                {posts.map((p) => (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <BlogCard post={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-brand-line bg-brand-soft p-10 text-center">
              <p className="text-lg font-bold text-brand-navy">No articles found</p>
              <p className="mt-2 text-[15px] text-brand-muted">Try another topic or search term.</p>
              <button
                type="button"
                onClick={clear}
                className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue hover:text-brand-navy"
              >
                <X className="h-4 w-4" aria-hidden />
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <FinalCTA className="bg-brand-soft" />
    </SiteLayout>
  )
}
