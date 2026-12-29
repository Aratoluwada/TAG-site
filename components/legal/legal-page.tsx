import { BrandHero } from "@/components/brand-hero";

export type LegalSection = { heading: string; body: readonly string[] };

export function LegalPage({ id, title, updated, sections }: { id: string; title: readonly string[]; updated: string; sections: readonly LegalSection[] }) {
  return (
    <main id="main">
      <BrandHero eyebrow={`Last updated ${updated}`} id={id} title={title} />
      <div className="page-shell section-sm">
        <div className="max-w-3xl space-y-12">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary sm:text-3xl">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p className="mt-4 text-base leading-7 text-text-secondary [overflow-wrap:anywhere] sm:text-lg sm:leading-8" key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
