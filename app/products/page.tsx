import type { Metadata } from "next";
import { PageView } from "@/components/site-shell";
import { productListJsonLd } from "@/data/seo";
import { pageAlternates } from "@/data/site";

export const metadata: Metadata = { alternates: pageAlternates("en", "products") };

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productListJsonLd) }} />
      <PageView locale="en" slug="products" />
    </>
  );
}
