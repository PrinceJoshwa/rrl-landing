import type { Metadata } from "next"
import Lifeatrrl from "./LifeatRrl"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Careers at RRL Builders | Join Our Growing Team in Bangalore",
  description:
    "Explore life at RRL Builders and Developers in Bangalore. Join our growing team of Sales, Marketing and Site Engineering professionals. Apply now today.",
  alternates: { canonical: canonicalUrl("/careers/life-at-rrl") },
}

export default function CareersPage() {
  return <Lifeatrrl />
}
