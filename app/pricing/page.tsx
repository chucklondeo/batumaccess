import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/simple-page";
import { contact, products } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing & Quotations",
  description:
    "How Batum Technology prices servo barrier gates, door operators, safety radar and access control accessories: project quotations, OEM/ODM and distributor pricing.",
  alternates: { canonical: "/pricing/" }
};

// TODO(Chuck): add reference FOB prices (USD) per product here and as Offer price/priceCurrency in data/seo.ts.
export default function PricingPage() {
  return (
    <SimplePage
      kicker="Pricing"
      title="Pricing & quotations"
      intro="Batum products are B2B project equipment. Prices depend on configuration, quantity and destination market, so every order is quoted individually — usually within one business day."
      sections={[
        {
          heading: "Products quoted",
          body: (
            <ul className="list-disc space-y-1 pl-5">
              {products.map((product) => (
                <li key={product.id}>{product.name.en} — {product.summary.en}</li>
              ))}
            </ul>
          )
        },
        {
          heading: "What affects the price",
          body: "Arm length / door size, motor and controller configuration, radar and accessory options, software deployment (local server or cloud), order quantity, OEM/ODM branding, and shipping terms (EXW / FOB Shenzhen / CIF)."
        },
        {
          heading: "Distributors and OEM",
          body: "Distributor, integrator and OEM/ODM partners receive tiered pricing. Tell us your market and expected annual volume."
        },
        {
          heading: "Request a quote",
          body: (
            <>
              Send the country, lane or door count, required products and software mode via the{" "}
              <Link className="text-water underline" href="/contact/">inquiry form</Link>, email{" "}
              <a className="text-water underline" href={`mailto:${contact.email}`}>{contact.email}</a>, or WhatsApp {contact.phone}.
            </>
          )
        }
      ]}
    />
  );
}
