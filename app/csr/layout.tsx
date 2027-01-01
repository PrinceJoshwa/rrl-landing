import type { Metadata } from "next"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "CSR | RRL Builders and Developers",
  description: "Explore CSR initiatives by RRL Builders and Developers. We support community development, social welfare and sustainable growth for people in Bengaluru.",
  alternates: { canonical: canonicalUrl("/csr") },
}

export default function CSRLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
