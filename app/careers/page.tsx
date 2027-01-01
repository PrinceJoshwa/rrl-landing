import type { Metadata } from "next"
import CareersPageClient from "./CareersPageClient"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Careers at RRL Builders | Join Our Growing Team in Bangalore",
  description:
    "Build your career with RRL Builders and Developers in Bangalore. We are hiring Sales Executives, Marketing Managers and Site Engineers. Apply now today.",
  alternates: { canonical: canonicalUrl("/careers") },
}

export default function CareersPage() {
  return <CareersPageClient />
}
