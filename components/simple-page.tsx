import { SiteShell } from "@/components/site-shell";

/** English-only content page (Terms, Pricing) rendered inside the normal site header/footer. */
export function SimplePage({
  kicker,
  title,
  intro,
  sections
}: {
  kicker: string;
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: React.ReactNode }>;
}) {
  return (
    <SiteShell locale="en">
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-water">{kicker}</p>
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">{title}</h1>
          <p className="mt-5 text-base leading-8 text-steel sm:text-lg">{intro}</p>
          <div className="mt-10 space-y-6">
            {sections.map((section) => (
              <article key={section.heading} className="glass-card rounded-3xl p-6">
                <h2 className="text-xl font-semibold text-white">{section.heading}</h2>
                <div className="mt-3 text-sm leading-7 text-steel">{section.body}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
