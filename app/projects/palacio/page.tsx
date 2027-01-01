import type { Metadata } from "next"
import PalacioPageClient from "./PalacioPageClient"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "RRL Palacio | Ready to Move 2 & 3 BHK Flats in Medahalli, Bangalore",
  description:
    "Explore RRL Palacio luxury 2 & 3 BHK ready to move flats in Medahalli, Bangalore. 103 RERA approved units across 1.5 acres. Enquire for best price today.",
  alternates: { canonical: canonicalUrl("/projects/palacio") },
  keywords: [
    "RRL Palacio",
    "apartments in medahalli",
    "flats in medahalli bangalore",
    "ready to move flats bangalore",
    "2 bhk medahalli",
    "3 bhk medahalli",
  ],
}

export default function PalacioPage() {
  return <PalacioPageClient />
}
