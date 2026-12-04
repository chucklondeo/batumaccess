import type { Metadata } from "next";
import { PageView } from "@/components/site-shell";
import { pageAlternates } from "@/data/site";

export const metadata: Metadata = { alternates: pageAlternates("en", "seo-hub") };

export default function Page() { return <PageView locale="en" slug="seo-hub" />; }
