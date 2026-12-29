import { PageLink } from "@/components/page-link";

import { RevealText } from "@/components/reveal-text";
import { buttonVariants } from "@/components/ui/button";
import { ArrowOut } from "@/components/ui/icons";

type FinalCtaProps = {
  eyebrow?: string;
  /** Two lines. */
  title?: readonly [string, string];
  body?: string;
  label?: string;
  href?: string;
};

/** The closing call to action on most pages. */
export function FinalCta({
  eyebrow = "Start something",
  title = ["Have something", "to build?"],
  body = "Tell us what you're working on, even if it's still a rough idea. We'll reply with questions, a plan, or both.",
  label = "Start a project",
  href = "/contact",
}: FinalCtaProps = {}) {
  return (
    <section className="border-t border-border">
      <div className="page-shell py-24 sm:py-32 lg:py-40">
        <p className="eyebrow mb-7">{eyebrow}</p>
        <h2 className="font-display text-[clamp(2.1rem,10vw,4.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-text-primary sm:text-[clamp(3.25rem,8.6vw,8rem)]">
          <RevealText accent={1} lines={title} />
        </h2>
        <div className="mt-10 flex flex-col items-start gap-8 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">{body}</p>
          <PageLink className={buttonVariants({ variant: "primary" })} href={href}>
            {label} <ArrowOut size={16} />
          </PageLink>
        </div>
      </div>
    </section>
  );
}
