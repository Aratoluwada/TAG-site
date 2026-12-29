import type { Metadata } from "next";
import Link from "next/link";

import { BrandHero } from "@/components/brand-hero";
import { BrandMark } from "@/components/brand-logo";
import { FinalCta } from "@/components/home/final-cta";
import { ArrowOut } from "@/components/ui/icons";
import { principles, team } from "@/data/about";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description: "TAG Studio designs and builds websites and web platforms for schools, churches, businesses and people.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <BrandHero eyebrow="About TAG Studio" id="about-title" title={["Made to", "be used."]}>
        <p className="max-w-[36rem] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
          TAG Studio is a digital development studio. We design and build websites and web platforms that give people a clear reason to
          visit and an easy way to act.
        </p>
      </BrandHero>

      <section aria-labelledby="story-title" className="section">
        <div className="page-shell grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,11vw,4rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-text-primary lg:text-[clamp(4rem,5.6vw,5.5rem)]" id="story-title">
              Good work deserves <span className="text-brand-soft">a good home.</span>
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-text-secondary sm:text-xl sm:leading-9 lg:pt-10">
            <p className="text-text-primary">
              Plenty of schools, churches and small organizations do excellent work that is hard to find online, or hard to understand
              once you find it.
            </p>
            <p>
              We close that gap. That can mean a school site where parents register a child, a church site with its songs and service
              times, or a card maker that helps people invite their friends to a conference.
            </p>
            <p>
              We also build products of our own and enter hackathons, which is where we try new ideas before we bring them into client
              work.
            </p>
            <Link className="project-link" href="/work">
              See all {projects.length} projects <ArrowOut size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="on-brand">
        <div className="page-shell py-20 sm:py-28 lg:py-36">
          <p className="eyebrow">What we hold to</p>
          <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,11vw,4rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-text-primary lg:text-[clamp(4rem,5.6vw,5.5rem)]" id="principles-title">Three habits, every project.</h2>
          <ol className="mt-14 border-t border-border sm:mt-20">
            {principles.map((item, index) => (
              <li className="grid gap-3 border-b border-border py-7 sm:grid-cols-[4rem_1fr_1.2fr] sm:items-baseline sm:gap-8 sm:py-9" key={item.title}>
                <span className="font-display text-sm text-text-secondary">0{index + 1}</span>
                <h3 className="font-display text-3xl font-bold tracking-[-0.025em] text-text-primary sm:text-4xl">{item.title}</h3>
                <p className="max-w-xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="team-title" className="section">
        <div className="page-shell">
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,11vw,4rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-text-primary lg:text-[clamp(4rem,5.6vw,5.5rem)]" id="team-title">
            The people <span className="text-brand-soft">behind it.</span>
          </h2>
          <ul className="mt-14 grid gap-6 sm:mt-20 sm:grid-cols-2">
            {team.map((member) => (
              <li className="card flex items-center gap-6 p-6 sm:gap-8 sm:p-8" key={member.name ?? member.role}>
                <span className="grid size-20 shrink-0 place-items-center rounded-control bg-brand text-white sm:size-28">
                  <BrandMark className="size-10 sm:size-14" />
                </span>
                <div>
                  <p className="eyebrow">{member.role}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-text-primary sm:text-3xl">
                    {member.name ?? "Profile coming soon"}
                  </h3>
                  {member.bio && <p className="mt-3 text-base leading-7 text-text-secondary">{member.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
