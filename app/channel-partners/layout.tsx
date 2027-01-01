import type { Metadata } from "next"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Channel Partners | RRL Builders and Developers",
  description: "Partner with RRL Builders and Developers as a channel partner. Sell premium residential and commercial projects in Bengaluru and grow your business.",
  alternates: { canonical: canonicalUrl("/channel-partners") },
}

export default function ChannelPartnersLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
