import { contact, faqs, products } from "@/data/site";

const siteUrl = "https://batumaccess.com";
const orgId = `${siteUrl}/#organization`;

/**
 * Business facts used by every JSON-LD block.
 * TODO(Chuck): replace `streetAddress` with the full factory/office street address,
 * and add more `sameAs` profiles (LinkedIn, Alibaba, Made-in-China, YouTube, Facebook…).
 */
export const businessAddress = {
  "@type": "PostalAddress",
  addressLocality: "Shajing, Bao'an District, Shenzhen",
  addressRegion: "Guangdong",
  addressCountry: "CN"
};

export const sameAsProfiles = [
  "https://batumtech.com"
];

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": orgId,
  name: "Batum Technology",
  legalName: "巴圖姆（深圳）科技有限公司",
  alternateName: ["Batum Tech", "巴图姆", "巴圖姆"],
  url: siteUrl,
  email: contact.email,
  telephone: contact.phone,
  address: businessAddress,
  sameAs: sameAsProfiles,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: contact.phone,
      email: contact.email,
      availableLanguage: ["English", "Chinese"],
      areaServed: "Worldwide"
    }
  ],
  description:
    "Low-voltage servo smart parking, pedestrian access control, platform screen door control, safety radar and parking software manufacturer.",
  areaServed: ["Global", "Hong Kong", "Singapore", "Vietnam", "Malaysia", "Thailand", "Europe", "Middle East"],
  knowsAbout: [
    "Servo barrier gate",
    "Door operator",
    "Safety radar",
    "Parking software",
    "Pedestrian access gate",
    "Platform screen door control"
  ]
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Batum Technology",
  url: siteUrl,
  publisher: { "@id": orgId },
  inLanguage: ["en", "zh-Hant", "es", "vi", "ms", "th", "ja", "ko"]
};

/** Products on the home page / products page. Prices are quotation-based, so offers point at the pricing page. */
export const productListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Batum Technology products",
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      "@id": `${siteUrl}/products/#${product.id}`,
      name: product.name.en,
      description: product.summary.en,
      category: product.category,
      brand: { "@type": "Brand", name: "Batum" },
      manufacturer: { "@id": orgId },
      url: `${siteUrl}/products/`,
      additionalProperty: product.specs.en.map((spec) => ({ "@type": "PropertyValue", name: "Feature", value: spec })),
      offers: {
        "@type": "Offer",
        url: `${siteUrl}/pricing/`,
        availability: "https://schema.org/InStock",
        businessFunction: "https://purl.org/goodrelations/v1#Sell",
        seller: { "@id": orgId }
      }
    }
  }))
};

export const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "OEM / ODM servo access control and parking system integration",
  serviceType: "Access control hardware manufacturing and parking software integration",
  provider: { "@id": orgId },
  areaServed: "Worldwide",
  url: `${siteUrl}/solutions/`
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.en.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a }
  }))
};
