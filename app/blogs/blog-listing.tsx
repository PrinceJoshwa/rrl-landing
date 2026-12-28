"use client"

import { useState } from "react"
import type { BlogSummary } from "@/lib/wordpress"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen, Building2, CalendarDays, ChevronRight, MapPin } from "lucide-react"

const POSTS_PER_PAGE = 9

const projects = [
  {
    name: "RRL Palm Altezze",
    location: "Varthur, Bangalore",
    type: "Premium Apartment",
    status: "Open for booking",
    image: "https://ik.imagekit.io/j0xzq9pns/Project/RRL%20project%20explore%20(366%20x%20256%20px)/RRL%20Palm%20Altezze.png?updatedAt=1766849725863",
    href: "/projects/palm-altezze",
  },
  {
    name: "RRL Code Name - NC 216",
    location: "Sarjapur, Bangalore",
    type: "Premium Apartment",
    status: "Open for EOI",
    image: "https://ik.imagekit.io/j0xzq9pns/Project/RRL%20project%20explore%20(366%20x%20256%20px)/NC%20216.png?updatedAt=1766849714503",
    href: "/projects/nc-216",
  },
  {
    name: "RRL Palacio",
    location: "Medahalli, Bangalore",
    type: "Luxury Apartment",
    status: "Ready to move",
    image: "https://ik.imagekit.io/j0xzq9pns/Project/RRL%20project%20explore%20(366%20x%20256%20px)/RRL%20Palacio.png?updatedAt=1766849721531",
    href: "/projects/palacio",
  },
  {
    name: "RRL Nature Woods",
    location: "Sarjapur, Bangalore",
    type: "Premium Apartment",
    status: "Completed",
    image: "https://ik.imagekit.io/j0xzq9pns/Project/RRL%20project%20explore%20(366%20x%20256%20px)/RRL%20Nature%20Woods.png?updatedAt=1766849724502",
    href: "/projects/nature-woods",
  },
  {
    name: "RRL Towers",
    location: "Sarjapur",
    type: "Commercial Complex",
    status: "Operational",
    image: "https://ik.imagekit.io/j0xzq9pns/Project/RRL%20project%20explore%20(366%20x%20256%20px)/RRL%20Towers.png?updatedAt=1766849720451",
    href: "/projects/commercial",
  },
  {
    name: "RRL Complex",
    location: "Attibele Sarjapur Road",
    type: "Commercial Project",
    status: "Completed",
    image: "https://ik.imagekit.io/j0xzq9pns/Project/RRL%20project%20explore%20(366%20x%20256%20px)/RRL%20Complex.png?updatedAt=1766849724360",
    href: "/projects/complex",
  },
  {
    name: "Confident Atria",
    location: "Sarjapura - Attibele Road",
    type: "Premium Villa",
    status: "Possession in 4 months",
    image: "https://ik.imagekit.io/j0xzq9pns/svt/Atria%20poster%20web.png",
    href: "/projects/confident-atria",
  },
]

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date))
}

export default function BlogListing({ posts }: { posts: BlogSummary[] }) {
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE)

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative isolate overflow-hidden border-b border-gold-900/60 bg-[#090909]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(217,164,6,0.18),transparent_55%)]" />
        <div className="container mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-700/70 bg-gold-500/10 px-4 py-2 text-sm font-medium text-gold-300">
            <BookOpen className="h-4 w-4" /> Ideas for your next move
          </p>
          <h1 className="max-w-3xl font-playfair text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            RRL Builders and Developers -<span className="text-gold-400">Best Apartment projects in Sarjapura </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            Practical home buying guides, neighbourhood insights, and ideas for finding a home that fits your life.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">Latest articles</p>
            <h2 className="font-playfair text-2xl font-semibold sm:text-3xl">Ideas, guides &amp; insights</h2>
          </div>
          {posts.length > 0 && <span className="text-sm text-gray-500">{posts.length} articles</span>}
        </div>

        {posts.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center text-gray-400">There are no published articles yet.</div>
        )}

        {posts.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.slice(0, visibleCount).map((post) => {
                const { cover, title, excerpt } = post
                return (
                  <article key={post.id} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101010] transition-all duration-300 hover:-translate-y-1 hover:border-gold-800/80 hover:shadow-[0_16px_50px_rgba(217,164,6,0.08)]">
                    <Link href={`/blogs/${post.slug}/`} className="relative block aspect-[16/10] overflow-hidden bg-gradient-to-br from-gold-950/60 to-gray-900" aria-label={`Read ${title}`}>
                      {cover ? <Image src={cover} alt={title} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center"><BookOpen className="h-10 w-10 text-gold-500/50" /></div>}
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-gold-400"><CalendarDays className="h-3.5 w-3.5" />{formatDate(post.date)}</p>
                      <h3 className="font-playfair text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold-300">{title}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">{excerpt}</p>
                      <Link href={`/blogs/${post.slug}/`} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-gold-300 hover:text-gold-200">
                        Read article <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>

            {visibleCount < posts.length && (
              <div className="mt-12 text-center">
                <button type="button" onClick={() => setVisibleCount((count) => count + POSTS_PER_PAGE)} className="inline-flex items-center gap-2 rounded-full border border-gold-700 px-6 py-3 font-semibold text-gold-300 transition-colors hover:bg-gold-500 hover:text-black">
                  Load more articles <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section className="border-t border-gold-900/50 bg-[#090909] py-16 sm:py-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">Find your next address</p>
              <h2 className="font-playfair text-3xl font-semibold sm:text-4xl">Explore Our Projects</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
                Discover RRL homes and communities across Bangalore, from premium apartments to commercial spaces.
              </p>
            </div>
            <Link href="/projects" className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-gold-700 px-5 py-3 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-500 hover:text-black">
              View all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.name}
                href={project.href}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition-all duration-300 hover:-translate-y-1 hover:border-gold-800/80 hover:shadow-[0_16px_50px_rgba(217,164,6,0.08)]"
              >
                <div className="relative aspect-[366/256] overflow-hidden bg-gray-900">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-xs font-semibold text-gold-200 backdrop-blur-sm">
                    {project.status}
                  </span>
                </div>
                <div className="p-5">
                  <p className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gold-400">
                    <Building2 className="h-3.5 w-3.5" /> {project.type}
                  </p>
                  <h3 className="font-playfair text-xl font-semibold text-white transition-colors group-hover:text-gold-300">{project.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="h-4 w-4 shrink-0 text-gray-500" /> {project.location}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                    Explore project <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
