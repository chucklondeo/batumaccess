"use client";

import { useEffect } from "react";

type ProductSummary = { id: string; name: string; summary: string; specs: string[]; datasheet: string };
type ContactInfo = { company: string; email: string; phone: string; wechat: string; whatsappUrl: string };

type WebMcpTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
};

type ModelContext = {
  registerTool?: (tool: WebMcpTool) => unknown;
  unregisterTool?: (name: string) => unknown;
  provideContext?: (context: { tools: WebMcpTool[] }) => unknown;
};

const text = (value: unknown) => ({ content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }] });

/**
 * Registers WebMCP tools (navigator.modelContext) so in-browser AI agents can query
 * products and contact details and send a project inquiry without scraping the page.
 */
export function WebMcpTools({ products, contact }: { products: ProductSummary[]; contact: ContactInfo }) {
  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!modelContext) return;

    const tools: WebMcpTool[] = [
      {
        name: "list_products",
        description: "List Batum Technology products (servo barrier gates, door operators, safety radar, accessories) with key features and datasheet links.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        execute: async () => text({ products, pricing: "Quotation-based per project. See https://batumaccess.com/pricing/" })
      },
      {
        name: "get_contact_info",
        description: "Get Batum Technology sales contact details: email, phone/WhatsApp, WeChat and company name.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        execute: async () => text({ ...contact, location: "Shajing, Bao'an District, Shenzhen, Guangdong, China" })
      },
      {
        name: "request_quote",
        description: "Send a project inquiry / quotation request to Batum Technology sales (sales@batumaccess.com). Only call this when the user has asked to contact Batum.",
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string", description: "Contact person name" },
            email: { type: "string", description: "Reply email address" },
            company: { type: "string" },
            country: { type: "string", description: "Project country" },
            whatsapp: { type: "string" },
            interested_product: { type: "string", description: "Product(s) of interest" },
            project_requirements: { type: "string", description: "Lane/door count, quantities, software mode and other requirements" }
          },
          required: ["name", "email", "project_requirements"]
        },
        execute: async (input) => {
          const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ _subject: "Batum Technology website inquiry (WebMCP agent)", ...input })
          });
          return text(response.ok ? "Inquiry sent. Batum sales will reply by email." : `Inquiry failed (HTTP ${response.status}). Email ${contact.email} instead.`);
        }
      }
    ];

    if (modelContext.registerTool) {
      tools.forEach((tool) => modelContext.registerTool?.(tool));
      return () => tools.forEach((tool) => modelContext.unregisterTool?.(tool.name));
    }
    modelContext.provideContext?.({ tools });
  }, [products, contact]);

  return null;
}
