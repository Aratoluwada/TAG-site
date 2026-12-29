import { BrandHero } from "@/components/brand-hero";

export function ContactHero() {
  return (
    <BrandHero eyebrow="Contact" id="contact-hero-title" title={["Start a", "project."]}>
      <p className="max-w-[36rem] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
        Tell us what you&apos;re building. Send the details through the form, or skip it and reach us directly on WhatsApp, email or
        LinkedIn.
      </p>
    </BrandHero>
  );
}
