import { PartnersSection } from "@/components/partners/partners-section";
import type { Metadata } from "next"
import { canonicalUrl } from "@/lib/seo"

export const metadata: Metadata = {
    title: "Our Partners | RRL Builders and Developers",
    description: "Meet our trusted partners at RRL Builders and Developers who help us create quality homes and strong communities across Bengaluru with excellence today.",
    alternates: { canonical: canonicalUrl("/our-partners") },
}

export default function OurPartnersPage() {
    return (
        <>
            <PartnersSection />
        </>
    );
}
