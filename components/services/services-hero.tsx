import { BrandHero } from "@/components/brand-hero";
import { serviceSections } from "@/data/services";

export function ServicesHero() {
  return (
    <BrandHero eyebrow="Services" id="services-hero-title" title={["What we", "build."]}>
      <p className="max-w-[36rem] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
        Websites, platforms, experiences and brand systems for businesses, schools, churches and organizations. Here is what each one
        is, what goes into it, and who it is for.
      </p>
      <nav aria-label="Jump to a service" className="mt-12 grid grid-cols-1 gap-x-6 border-t border-border min-[420px]:grid-cols-2 md:grid-cols-4">
        {serviceSections.map((service) => (
          <a
            className="flex items-baseline gap-3 py-4 text-text-secondary underline-offset-4 hover:underline sm:py-5"
            href={`#${service.id}`}
            key={service.id}
          >
            <span className="font-display text-xs tracking-[0.14em]">{service.number}</span>
            <span className="font-display text-base font-semibold tracking-[-0.01em] text-text-primary sm:text-lg">{service.title}</span>
          </a>
        ))}
      </nav>
    </BrandHero>
  );
}
