import type { Metadata } from "next";
import { SimplePage } from "@/components/simple-page";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Batum Technology website (batumaccess.com).",
  alternates: { canonical: "/terms/" }
};

// TODO(Chuck): have these terms reviewed before relying on them legally.
const sections = [
  {
    heading: "1. About this website",
    body: `batumaccess.com is operated by ${contact.company} ("Batum", "we"). By using the website you agree to these terms.`
  },
  {
    heading: "2. Product information",
    body: "Product descriptions, specifications and datasheets are provided for general information and may change without notice. Final specifications, prices, lead times and warranty terms are confirmed only in a written quotation or sales contract."
  },
  {
    heading: "3. Quotations and orders",
    body: "Inquiries submitted through the website are not orders. A binding order exists only after both parties confirm a written quotation, proforma invoice or contract."
  },
  {
    heading: "4. Intellectual property",
    body: "Text, images, logos, datasheets and software descriptions on this website belong to Batum or its licensors. You may download datasheets for evaluating Batum products; other copying or redistribution requires our written permission."
  },
  {
    heading: "5. Automated access and AI use",
    body: "Search engines and AI assistants may read and cite this website to answer questions about Batum products. Use of the content to train AI models is not permitted, as declared in our robots.txt Content-Signal."
  },
  {
    heading: "6. Inquiry data",
    body: `Information you submit through the inquiry form (name, company, email, WhatsApp, country and project details) is used only to respond to your inquiry and is sent to ${contact.email}.`
  },
  {
    heading: "7. Limitation of liability",
    body: "The website is provided as is. To the extent permitted by law, Batum is not liable for losses arising from use of the website content. Product liability and warranty are governed by the relevant sales contract."
  },
  {
    heading: "8. Contact",
    body: `Questions about these terms: ${contact.email} · ${contact.phone}.`
  }
];

export default function TermsPage() {
  return (
    <SimplePage
      kicker="Legal"
      title="Terms of Use"
      intro="Last updated: December 2026."
      sections={sections}
    />
  );
}
