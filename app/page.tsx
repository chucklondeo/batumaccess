import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { faqJsonLd, organizationJsonLd, productListJsonLd, servicesJsonLd, websiteJsonLd } from "@/data/seo";
import { pageAlternates } from "@/data/site";

export const metadata: Metadata = {
  alternates: pageAlternates("en")
};

const jsonLdBlocks = [organizationJsonLd, websiteJsonLd, productListJsonLd, servicesJsonLd, faqJsonLd];

export default function Home() {
  return (
    <>
      {jsonLdBlocks.map((block, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
      ))}
      <LandingPage />
    </>
  );
}
