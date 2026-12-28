import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { canonicalUrl } from "@/lib/seo"
import { BlogPostContent } from "./blog-post-content"

const WORDPRESS_API = "https://blog.rrlbuildersanddevelopers.com/wp-json/wp/v2/posts"
const BUILD_FETCH_HEADERS = { "x-rrl-static-build": Date.now().toString() }

type WordPressPost = {
  id: number
  date: string
  slug: string
  title: { rendered: string }
  excerpt: { rendered: string }
  content: { rendered: string }
  yoast_head_json?: {
    title?: string
    description?: string
    og_image?: Array<{ url?: string }>
  }
  metaTitle?: string
  metaDescription?: string
  meta?: { metaTitle?: string; metaDescription?: string }
  _embedded?: {
    [key: string]: Array<{
      source_url?: string
      alt_text?: string
      media_details?: { sizes?: { large?: { source_url?: string }; full?: { source_url?: string } } }
    }>
  }
}

type PageProps = { params: Promise<{ slug: string }> }

async function getPost(slug: string): Promise<WordPressPost | null> {
  const response = await fetch(`${WORDPRESS_API}?slug=${encodeURIComponent(slug)}&_embed=1`, { cache: "force-cache", headers: BUILD_FETCH_HEADERS })
  if (!response.ok) return null
  const posts = await response.json() as WordPressPost[]
  return posts[0] ?? null
}

function plainText(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim()
}

function getMetaTitle(post: WordPressPost) {
  return post.metaTitle || post.meta?.metaTitle || post.yoast_head_json?.title || plainText(post.title.rendered)
}

function getMetaDescription(post: WordPressPost) {
  return post.metaDescription || post.meta?.metaDescription || post.yoast_head_json?.description || plainText(post.excerpt.rendered)
}

function getImage(post: WordPressPost) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0]
  return media?.media_details?.sizes?.large?.source_url ?? media?.media_details?.sizes?.full?.source_url ?? media?.source_url ?? post.yoast_head_json?.og_image?.[0]?.url
}

export async function generateStaticParams() {
  const slugs: Array<{ slug: string }> = []
  let currentPage = 1
  let totalPages = 1

  do {
    const response = await fetch(`${WORDPRESS_API}?per_page=100&page=${currentPage}&_fields=slug`, { cache: "force-cache", headers: BUILD_FETCH_HEADERS })
    if (!response.ok) {
      throw new Error(`Could not fetch WordPress post slugs (HTTP ${response.status}).`)
    }

    const posts = await response.json() as Array<{ slug: string }>
    slugs.push(...posts.filter((post) => post.slug).map((post) => ({ slug: post.slug })))
    totalPages = Number(response.headers.get("X-WP-TotalPages") ?? "1")
    currentPage += 1
  } while (currentPage <= totalPages)

  return slugs
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) {
    return {
      title: "Article not found | RRL Builders and Developers",
      robots: { index: false, follow: false },
      alternates: { canonical: canonicalUrl(`/blogs/${slug}`) },
    }
  }

  const title = getMetaTitle(post)
  const description = getMetaDescription(post)
  const url = canonicalUrl(`/blogs/${post.slug}`)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      ...(post.yoast_head_json?.og_image?.[0]?.url
        ? { images: [post.yoast_head_json.og_image[0].url] }
        : {}),
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const title = plainText(post.title.rendered)
  return (
    <main className="min-h-screen bg-black text-white">
      <BlogPostContent
        slug={post.slug}
        initialContent={post.content.rendered}
        initialTitle={title}
        initialDate={post.date}
        initialImage={getImage(post)}
      />
    </main>
  )
}
