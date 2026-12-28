import { cache } from "react"

const endpoint = "https://blog.rrlbuildersanddevelopers.com/wp-json/wp/v2/posts"

export type BlogSummary = {
  id: number
  slug: string
  date: string
  title: string
  excerpt: string
  cover?: string
}

function textOnly(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim()
}

export const getBlogSummaries = cache(async (): Promise<BlogSummary[]> => {
  const posts: BlogSummary[] = []
  let page = 1
  let pages = 1
  do {
    const response = await fetch(`${endpoint}?_embed=1&per_page=100&page=${page}`, { cache: "force-cache" })
    if (!response.ok) throw new Error(`WordPress blog listing failed (HTTP ${response.status})`)
    const data = await response.json() as Array<{
      id: number; slug: string; date: string
      title: { rendered: string }; excerpt: { rendered: string }
      _embedded?: { "wp:featuredmedia"?: Array<{ source_url?: string; media_details?: { sizes?: { medium_large?: { source_url?: string } } } }> }
    }>
    for (const post of data) {
      if (!post.slug) continue
      const media = post._embedded?.["wp:featuredmedia"]?.[0]
      posts.push({ id: post.id, slug: post.slug, date: post.date, title: textOnly(post.title.rendered), excerpt: textOnly(post.excerpt.rendered), cover: media?.media_details?.sizes?.medium_large?.source_url ?? media?.source_url })
    }
    pages = Number(response.headers.get("X-WP-TotalPages") ?? "1") || 1
    page++
  } while (page <= pages)
  return posts
})
