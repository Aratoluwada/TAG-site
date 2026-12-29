import { BrandHero } from "@/components/brand-hero";

export function WorkHero({ projectCount }: { projectCount: number }) {
  return (
    <BrandHero eyebrow={`${projectCount} projects`} id="work-title" title={["Work that", "speaks."]}>
      <p className="max-w-[36rem] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
        School and church websites, event pages, and products built at hackathons or on our own time. Open any project to see
        what it does and how it was made.
      </p>
    </BrandHero>
  );
}
