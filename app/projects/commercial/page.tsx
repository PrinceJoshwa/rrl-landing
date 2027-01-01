import type { Metadata } from "next"
import CommercialPageClient from "./CommercialPageClient"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "RRL Commercial Projects | Premium Office & Retail Spaces in Bangalore",
  description:
    "Explore RRL Towers & RRL Complex premium commercial spaces in Sarjapur and Attibele, Bangalore by RRL Builders and Developers. Enquire today for business.",
  alternates: { canonical: canonicalUrl("/projects/commercial") },
}

export default function CommercialPage() {
  return <CommercialPageClient />
}
