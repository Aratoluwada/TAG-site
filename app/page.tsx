import { DifferenceSection } from "@/components/home/difference-section";
import { FeaturedWork } from "@/components/home/featured-work";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhoWeBuildFor } from "@/components/home/who-we-build-for";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <FeaturedWork />
      <ServicesSection />
      <DifferenceSection />
      <WhoWeBuildFor />
      <ProcessSection />
      <FinalCta />
    </main>
  );
}
