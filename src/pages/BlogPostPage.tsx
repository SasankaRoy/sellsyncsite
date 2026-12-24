import { Link, Navigate, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Calendar, Clock, ListOrdered } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteLayout } from "@/components/site/site-layout"
import { PageHero } from "@/components/site/page-hero"
import { FinalCTA } from "@/components/site/sections"
import { gradientCtaButton, reveal } from "@/components/site/brand"
import { BLOG_POSTS, CATEGORY_STYLE, getPost, slugifyHeading } from "@/components/site/blog-data"
import { BlogCard, BlogImage } from "@/components/site/blog-card"
import { cn } from "@/lib/utils"

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <Navigate to="/blog" replace />

  const related = [
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3)

  return (
    <SiteLayout title={post.title} description={post.excerpt} image={post.image}>
      <PageHero
        breadcrumb={post.category}
        parent={{ label: "Blog", to: "/blog" }}
        eyebrow={post.category}
        title={post.title}
        description={
          <span className="flex flex-col gap-4">
            <span>{post.excerpt}</span>
            <span className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-white/70">
              <span className="font-semibold text-white">SellSync Team</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden />
                {post.readMinutes} min read
              </span>
            </span>
          </span>
        }
        showActions={false}
      />

      <section className="bg-white py-12 md:py-16">
        <div className="brand-container">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
            <motion.article {...reveal} className="min-w-0">
              <BlogImage post={post} className="h-64 rounded-2xl border border-brand-line sm:h-80" />

              <div className="mt-10 space-y-10">
                {post.sections.map((s) => (
                  <section key={s.heading} id={slugifyHeading(s.heading)} className="scroll-mt-24">
                    <h2 className="text-[24px] font-bold leading-tight text-brand-navy md:text-[28px]">{s.heading}</h2>
                    {s.paragraphs.map((p) => (
                      <p key={p} className="mt-4 text-[17px] leading-[1.75] text-brand-ink/90">
                        {p}
                      </p>
                    ))}
                    {s.list && (
                      <ul className="mt-5 space-y-3 rounded-2xl border border-brand-line bg-brand-soft p-6">
                        {s.list.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-[16px] leading-relaxed text-brand-ink">
                            <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {post.feature && (
                <div className="mt-12 flex flex-col items-start gap-5 rounded-2xl bg-brand-navy p-7 text-white sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-sky">See it in SellSync</p>
                    <p className="mt-1 text-xl font-bold">{post.feature.label.replace(/^(Explore|Browse) /, "")}</p>
                  </div>
                  <Link
                    to={post.feature.to}
                    className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[10px] bg-white px-6 text-base font-semibold text-brand-navy transition-colors hover:bg-brand-soft"
                  >
                    {post.feature.label}
                    <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                </div>
              )}

              <Link to="/blog" className="mt-10 inline-flex items-center gap-2 text-[15px] font-semibold text-brand-blue hover:text-brand-navy">
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back to all articles
              </Link>
            </motion.article>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <nav aria-label="In this article" className="rounded-2xl border border-brand-line bg-white p-6">
                <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-brand-navy">
                  <ListOrdered className="h-4 w-4 text-brand-blue" aria-hidden />
                  In this article
                </p>
                <ol className="mt-4 space-y-1 border-l-2 border-brand-divider">
                  {post.sections.map((s) => (
                    <li key={s.heading}>
                      <a
                        href={`#${slugifyHeading(s.heading)}`}
                        className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-[14px] leading-snug text-brand-muted transition-colors hover:border-brand-orange hover:text-brand-navy"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="relative overflow-hidden rounded-2xl bg-brand-navy p-6 text-white">
                <div className="pointer-events-none absolute -bottom-20 -right-16 h-52 w-52 rounded-full bg-brand-sky/25 blur-3xl" />
                <p className="relative text-xl font-bold">See SellSync in action</p>
                <p className="relative mt-2 text-[15px] leading-relaxed text-white/75">
                  Get a free, personal walkthrough built around your store.
                </p>
                <Button asChild className={cn(gradientCtaButton, "relative mt-5 h-11 w-full text-[15px]")}>
                  <Link to="/demo">
                    <Calendar className="h-5 w-5" />
                    Book a Free Demo
                  </Link>
                </Button>
              </div>

              <div className="rounded-2xl border border-brand-line bg-brand-soft p-6">
                <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-brand-navy">Topic</p>
                <Link
                  to="/blog#articles"
                  className={cn("mt-3 inline-block rounded-full px-3 py-1 text-[13px] font-bold uppercase tracking-wide", CATEGORY_STYLE[post.category])}
                >
                  {post.category}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="brand-section bg-brand-soft">
        <div className="brand-container">
          <div className="mx-auto mb-8 flex max-w-6xl items-end justify-between gap-4">
            <h2 className="brand-h2">Keep Reading</h2>
            <Link to="/blog" className="hidden items-center gap-1.5 text-[15px] font-semibold text-brand-blue hover:text-brand-navy sm:inline-flex">
              All articles
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </SiteLayout>
  )
}
