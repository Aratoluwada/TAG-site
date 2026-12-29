import { PageLink } from "@/components/page-link";

import { BrandHero } from "@/components/brand-hero";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main">
      <BrandHero eyebrow="Error 404" id="not-found-title" tall title={["This page", "isn't here."]}>
        <p className="max-w-[36rem] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">The link may be old or mistyped. These will get you back on track.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PageLink className={buttonVariants({ variant: "primary" })} href="/">Go home</PageLink>
          <PageLink className={buttonVariants({ variant: "secondary" })} href="/work">See our work</PageLink>
        </div>
      </BrandHero>
    </main>
  );
}
