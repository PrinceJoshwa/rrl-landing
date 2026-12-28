import type { Metadata } from "next"
import BlogListing from "./blog-listing"
import { canonicalUrl } from "@/lib/seo"
import { getBlogSummaries } from "@/lib/wordpress"

export const metadata: Metadata = {
  title: "RRL Blog | Home Buying Guides and Property Insights",
  description:
    "Explore home buying guides, apartment advice, and property insights from RRL Builders and Developers.",
  alternates: { canonical: canonicalUrl("/blogs") },
}

export default async function BlogPage() {
  const posts = await getBlogSummaries()
  return <BlogListing posts={posts} />
}
