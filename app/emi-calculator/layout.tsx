import type { Metadata } from "next"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Home Loan EMI Calculator | RRL Builders and Developers",
  description: "Get your home loan EMI instantly with RRL Builders and Developers EMI calculator. Plan monthly payments for flats and villas in Bengaluru easily today.",
  alternates: { canonical: canonicalUrl("/emi-calculator") },
}

export default function EmiCalculatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
