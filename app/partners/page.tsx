import { PartnersSection } from "@/components/partners/partners-section"
import type { Metadata } from "next"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Partners | RRL Builders and Developers",
  description: "Explore trusted project and business partners of RRL Builders and Developers, working together to deliver quality residential projects in Bengaluru.",
  alternates: { canonical: canonicalUrl("/partners") },
}

export default function PartnersPage() {
  return (
    <>
      <PartnersSection />
    </>
  )
}
