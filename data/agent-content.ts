import { contact, faqs, locales, messages, products, softwareFeatures, solutionCards } from "@/data/site";

const siteUrl = "https://batumaccess.com";
const en = messages.en;

/** /llms.txt — short site summary with links to the key pages (https://llmstxt.org). */
export function buildLlmsTxt() {
  return `# Batum Technology

> ${en.heroBody} Batum Technology (巴圖姆（深圳）科技有限公司) is an R&D and manufacturing company in Shenzhen, China, making low-voltage servo barrier gates, servo door operators, anti-smash safety radar, access control accessories and parking software for international projects.

- Sales contact: ${contact.email} · Phone/WhatsApp ${contact.phone} · WeChat ${contact.wechat}
- Pricing is quotation-based (B2B project equipment, OEM/ODM available): ${siteUrl}/pricing/
- Markdown version of the home page: ${siteUrl}/index.md

## Key pages

- [Products](${siteUrl}/products/): ${en.sections.products.body}
- [Solutions](${siteUrl}/solutions/): ${en.sections.solutions.body}
- [Cases](${siteUrl}/cases/): ${en.sections.cases.body}
- [Software](${siteUrl}/software/): ${en.sections.software.body}
- [About](${siteUrl}/about/): R&D and manufacturing company focused on low-voltage servo access control.
- [Contact / inquiry form](${siteUrl}/contact/): ${en.contactIntro}
- [FAQ](${siteUrl}/faq/): ${en.sections.faq.body}
- [Pricing & quotations](${siteUrl}/pricing/)
- [Terms of Use](${siteUrl}/terms/)

## Products

${products.map((p) => `- [${p.name.en}](${siteUrl}/products/): ${p.summary.en} Datasheet: ${siteUrl}${p.document}`).join("\n")}

## Languages

${locales.map((l) => `- [${l.native}](${siteUrl}${l.key === "en" ? "/" : `/${l.key}/`}) — ${l.market}`).join("\n")}

## Optional

- [Sitemap](${siteUrl}/sitemap.xml)
- [Insights](${siteUrl}/seo-hub/)
`;
}

/** /index.md — Markdown representation of the home page for agents that send Accept: text/markdown. */
export function buildHomeMarkdown() {
  return `# ${en.heroTitle}

${en.heroBody}

**Company:** ${contact.company}
**Email:** ${contact.email} · **Phone / WhatsApp:** ${contact.phone} · **WeChat:** ${contact.wechat}
**Location:** Shajing, Bao'an District, Shenzhen, Guangdong, China

## Products

${products
  .map(
    (p) => `### ${p.name.en}

${p.summary.en}

${p.specs.en.map((s) => `- ${s}`).join("\n")}

Datasheet: ${siteUrl}${p.document}`
  )
  .join("\n\n")}

Pricing: quotation-based per project — see ${siteUrl}/pricing/

## Solutions

${solutionCards.en.map((c) => `- **${c.title}** — ${c.body}`).join("\n")}

## Software

${softwareFeatures.en.map((f) => `- **${f.title}** — ${f.body}`).join("\n")}

## About

${en.sections.about.body}

## FAQ

${faqs.en.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}

## Contact

${en.contactIntro} Use the inquiry form at ${siteUrl}/contact/ or email ${contact.email}.

- [Terms of Use](${siteUrl}/terms/)
- [llms.txt](${siteUrl}/llms.txt)
`;
}
