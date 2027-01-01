import type { Metadata } from "next"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Events, Media and News | RRL Builders and Developers",
  description: "Get latest events, media coverage and news from RRL Builders and Developers. Explore project launches, updates and company highlights in Bengaluru today.",
  alternates: { canonical: canonicalUrl("/events-media-news") },
}

export default function EventsMediaNewsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
