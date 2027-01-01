import type { Metadata } from "next"
import PalmAltezzePageClient from "./PalmAltezzePageClient"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "RRL Palm Altezze | Premium 2 & 3 BHK Apartments in Varthur, Bangalore",
  description:
    "Explore RRL Palm Altezze premium 2 & 3 BHK apartments in Varthur, Bangalore. 115 units, possession in 2027. Open for booking, download brochure now.",
  alternates: { canonical: canonicalUrl("/projects/palm-altezze") },
  keywords: [
    "RRL Palm Altezze",
    "apartments in varthur",
    "flats in varthur bangalore",
    "2 bhk varthur",
    "3 bhk varthur",
    "palm altezze varthur",
  ],
}

export default function PalmAltezzePage() {
  return <PalmAltezzePageClient />
}
