import { Link } from "react-router-dom"
import { ArrowRight, Clock } from "lucide-react"
import { CATEGORY_STYLE, type BlogPost } from "@/components/site/blog-data"
import { cn } from "@/lib/utils"

/** Product screenshots and photos framed the same way as on the What's New page. */
export function BlogImage({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <div className={cn("flex items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#F5F8FC,#FFFFFF)] p-5", className)}>
      <img
        src={post.image}
        alt={post.imageAlt}
        loading="lazy"
        className="max-h-full max-w-[85%] rounded-md object-contain drop-shadow-[0_18px_24px_rgba(7,28,53,0.18)]"
      />
    </div>
  )
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_14px_34px_-26px_rgba(7,28,53,0.45)] transition-all hover:-translate-y-0.5 hover:border-brand-blue/50 hover:shadow-[0_24px_50px_-30px_rgba(7,28,53,0.5)]">
      <BlogImage post={post} className="h-48 border-b border-brand-divider" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-brand-muted">
          <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wide", CATEGORY_STYLE[post.category])}>
            {post.category}
          </span>
          <span>{post.date}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {post.readMinutes} min read
          </span>
        </div>
        <h3 className="mt-3 text-xl font-bold leading-snug text-brand-navy">
          <Link to={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-brand-blue">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-brand-muted">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-blue">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </article>
  )
}
