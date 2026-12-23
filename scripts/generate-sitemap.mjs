/**
 * Builds public/sitemap.xml from the site's own page lists (features, industries,
 * blog posts, comparisons and hardware), so it never misses a page.
 *
 * Run after adding or removing pages:   npm run sitemap
 * Change the domain with:               SITE_URL=https://www.example.com npm run sitemap
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createServer } from "vite"

const SITE_URL = (process.env.SITE_URL || "https://sellsync.com").replace(/\/+$/, "")
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

// Public marketing pages. Builder/dashboard pages, redirects and the 404 page are left out on purpose.
const STATIC_PAGES = [
  ["/", "1.0"],
  ["/products", "0.9"],
  ["/hardware", "0.9"],
  ["/pricing", "0.9"],
  ["/demo", "0.9"],
  ["/features", "0.8"],
  ["/industries", "0.8"],
  ["/switch", "0.8"],
  ["/compare", "0.8"],
  ["/blog", "0.7"],
  ["/user-guides", "0.6"],
  ["/video-tutorials", "0.6"],
  ["/whats-new", "0.6"],
  ["/about", "0.6"],
  ["/careers", "0.5"],
  ["/contact", "0.7"],
  ["/faq", "0.6"],
  ["/privacy-policy", "0.3"],
  ["/cookie-policy", "0.3"],
  ["/terms-of-service", "0.3"],
]

const server = await createServer({ root, logLevel: "error", server: { middlewareMode: true }, appType: "custom" })
try {
  const load = (p) => server.ssrLoadModule(p)
  const { FEATURES } = await load("/src/components/site/features-data.ts")
  const { INDUSTRY_PAGES } = await load("/src/components/site/industries-data.ts")
  const { BLOG_POSTS } = await load("/src/components/site/blog-data.ts")
  const { COMPETITORS } = await load("/src/components/site/compare-data.ts")
  const { PRODUCT_SLUGS } = await load("/src/components/site/product-slugs.ts")
  const { isPendingApproval } = await load("/src/components/site/hardware-approval.ts")

  const pages = [
    ...STATIC_PAGES,
    ...FEATURES.map((f) => [`/features/${f.slug}`, "0.7"]),
    ...INDUSTRY_PAGES.map((i) => [`/industries/${i.slug}`, "0.7"]),
    ...COMPETITORS.map((c) => [`/compare/${c.slug}`, "0.6"]),
    ...Object.entries(PRODUCT_SLUGS)
      .filter(([id]) => !isPendingApproval(Number(id)))
      .map(([, slug]) => [`/product/${slug}`, "0.7"]),
    ...BLOG_POSTS.map((p) => [`/blog/${p.slug}`, "0.6"]),
  ]

  const seen = new Set()
  const urls = pages
    .filter(([p]) => !seen.has(p) && seen.add(p))
    .map(([p, priority]) => `  <url>\n    <loc>${SITE_URL}${p === "/" ? "/" : p}</loc>\n    <priority>${priority}</priority>\n  </url>`)

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
  fs.writeFileSync(path.join(root, "public", "sitemap.xml"), xml)
  console.log(`Wrote public/sitemap.xml with ${urls.length} pages for ${SITE_URL}`)
} finally {
  await server.close()
}
