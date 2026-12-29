import Link from "next/link";

import { ArrowOut } from "@/components/ui/icons";
import { principles } from "@/data/about";

export function DifferenceSection() {
  return (
    <section aria-labelledby="difference-title" className="section">
      <div className="page-shell grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <p className="eyebrow">How we think</p>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,11vw,4rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-text-primary lg:text-[clamp(4rem,5.6vw,5.5rem)]" id="difference-title">
            Every part <span className="text-brand-soft">earns its place.</span>
          </h2>
          <p className="mt-8 max-w-md text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            Three habits shape everything we make, from a one-page event site to a full platform.
          </p>
          <Link className="project-link mt-8" href="/about">
            More about TAG Studio <ArrowOut size={16} />
          </Link>
        </div>
        <ol className="border-t border-border">
          {principles.map((item, index) => (
            <li className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border py-8 sm:grid-cols-[4rem_1fr] sm:py-10" key={item.title}>
              <span className="pt-1.5 font-display text-sm text-brand-soft">0{index + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-text-primary sm:text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-lg text-base leading-7 text-text-secondary">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
