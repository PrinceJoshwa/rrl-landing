"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { CalendarDays } from "lucide-react"

const WORDPRESS_API = "https://blog.rrlbuildersanddevelopers.com/wp-json/wp/v2/posts"

type PostUpdate = {
  date?: string
  title?: { rendered?: string }
  excerpt?: { rendered?: string }
  content?: { rendered?: string }
  _embedded?: {
    [key: string]: Array<{
      source_url?: string
      media_details?: { sizes?: { large?: { source_url?: string }; full?: { source_url?: string } } }
    }>
  }
  metaTitle?: string
  metaDescription?: string
  meta?: { metaTitle?: string; metaDescription?: string }
  yoast_head_json?: { title?: string; description?: string }
}

type Props = {
  slug: string
  initialContent: string
  initialTitle: string
  initialDate: string
  initialImage?: string
}

function plainText(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim()
}

function metaTitle(post: PostUpdate) {
  return post.metaTitle || post.meta?.metaTitle || post.yoast_head_json?.title || plainText(post.title?.rendered ?? "")
}

function metaDescription(post: PostUpdate) {
  return post.metaDescription || post.meta?.metaDescription || post.yoast_head_json?.description || plainText(post.excerpt?.rendered ?? "")
}

export function BlogPostContent({ slug, initialContent, initialTitle, initialDate, initialImage }: Props) {
  const [content, setContent] = useState(initialContent)
  const [title, setTitle] = useState(initialTitle)
  const [date, setDate] = useState(initialDate)
  const [image, setImage] = useState(initialImage)

  useEffect(() => {
    const controller = new AbortController()

    fetch(`${WORDPRESS_API}?slug=${encodeURIComponent(slug)}&_embed=1`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Could not refresh this article")
        return response.json() as Promise<PostUpdate[]>
      })
      .then((posts) => {
        const latest = posts[0]
        if (!latest) return

        if (latest.content?.rendered) setContent(latest.content.rendered)
        if (latest.title?.rendered) setTitle(plainText(latest.title.rendered))
        if (latest.date) setDate(latest.date)
        const media = latest._embedded?.["wp:featuredmedia"]?.[0]
        const latestImage = media?.media_details?.sizes?.large?.source_url ?? media?.media_details?.sizes?.full?.source_url ?? media?.source_url
        if (latestImage) setImage(latestImage)

        const latestTitle = metaTitle(latest)
        const latestDescription = metaDescription(latest)
        if (latestTitle) document.title = latestTitle
        if (latestDescription) {
          const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
          descriptionTag?.setAttribute("content", latestDescription)
        }
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") {
          // Keep the complete build-time article visible if WordPress is temporarily unavailable.
        }
      })

    return () => controller.abort()
  }, [slug])

  return (
    <>
      <article>
        <header className="border-b border-gold-900/60 bg-[#090909]">
          <div className="container mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">RRL Blogs</p>
            <h1 className="font-playfair text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{title}</h1>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-gray-400">
              <CalendarDays className="h-4 w-4 text-gold-400" /> {new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date))}
            </p>
            {image && (
              <div className="relative mt-9 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-gray-900">
                <Image src={image} alt={title} fill unoptimized sizes="(max-width: 896px) 100vw, 896px" className="object-cover" priority />
              </div>
            )}
          </div>
        </header>

        <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <div
            className="wp-article-content [&_a]:text-gold-300 [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-gold-500 [&_blockquote]:pl-5 [&_blockquote]:italic [&_figcaption]:mt-2 [&_figcaption]:text-sm [&_figcaption]:text-gray-500 [&_figure]:my-8 [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:font-playfair [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-playfair [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_li]:my-2 [&_li]:text-gray-300 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-6 [&_p]:text-base [&_p]:leading-8 [&_p]:text-gray-300 [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </article>
    </>
  )
}
