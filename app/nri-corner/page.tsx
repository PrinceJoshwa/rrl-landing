import type { Metadata } from "next"
import NriPageClient from "./NriPageClient"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
    title: "NRI Corner | Invest in Bangalore Real Estate from Abroad",
    description:
        "Invest in Bangalore real estate from abroad with RRL Builders NRI Corner. Get complete guidance on RBI rules, FEMA, home loans and premium projects.",
    alternates: { canonical: canonicalUrl("/nri-corner") },
}

export default function NriCornerPage() {
    return <NriPageClient />
}
