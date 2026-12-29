import Link from "next/link";

import { BrandHero } from "@/components/brand-hero";
import { buttonVariants } from "@/components/ui/button";
import { ArrowOut } from "@/components/ui/icons";

export function Hero() {
  return (
    <BrandHero eyebrow="Digital development studio" id="hero-title" tall title={["We build what", "should exist."]}>
      <p className="max-w-[36rem] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
        TAG Studio designs and builds websites and web platforms for schools, churches, businesses and people with something to say.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link className={buttonVariants({ variant: "primary" })} href="/contact">
          Start a project <ArrowOut size={16} />
        </Link>
        <Link className={buttonVariants({ variant: "secondary" })} href="/work">See our work</Link>
      </div>
    </BrandHero>
  );
}
