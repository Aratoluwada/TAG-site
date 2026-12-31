"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

import { ProjectPreview } from "@/components/home/project-preview";
import { PageLink } from "@/components/page-link";
import { RevealText } from "@/components/reveal-text";
import { buttonVariants } from "@/components/ui/button";
import { ArrowOut } from "@/components/ui/icons";
import { featuredProjects, projects, type Project } from "@/data/projects";

const count = featuredProjects.length;

/** Each project holds the screen while the next one slides over it. */
export function FeaturedWork() {
  const stackRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section aria-labelledby="featured-work-title" className="section">
      <div className="page-shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="display-title" id="featured-work-title"><RevealText lines={["Work that", "speaks."]} /></h2>
        <p className="max-w-md text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
          A few of the sites and products we have designed and built. Every screenshot is the real thing.
        </p>
      </div>

      <ol className="mt-14 px-2 sm:mt-20 sm:px-3 lg:px-4" ref={stackRef}>
        {featuredProjects.map((project, index) => (
          <StackCard index={index} key={project.slug} progress={scrollYProgress} project={project} />
        ))}
      </ol>

      <div className="page-shell mt-12 flex justify-center">
        <PageLink className={buttonVariants({ variant: "primary" })} href="/work">
          View all {projects.length} projects <ArrowOut size={16} />
        </PageLink>
      </div>
    </section>
  );
}

function StackCard({ project, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) {
  // Cards underneath shrink a little as later ones arrive, so the pile has depth.
  const scale = useTransform(progress, [index / count, 1], [1, 1 - (count - 1 - index) * 0.035]);

  return (
    <motion.li className="stack-card" style={{ scale, backgroundColor: project.tone, "--stack-index": index } as never}>
      <PageLink aria-label={`View ${project.name}`} className="stack-card-link" href={project.href}>
        <div className="flex flex-col justify-between gap-6 lg:py-4">
          <p className="text-sm font-semibold text-text-primary/80">{project.category}</p>
          <div>
            <h3 className="font-display text-[clamp(2rem,9vw,3.25rem)] font-semibold uppercase leading-[0.95] tracking-[-0.015em] text-text-primary lg:text-[clamp(2.75rem,4.6vw,4.75rem)]">
              {project.name}
            </h3>
            <p className="mt-4 max-w-md text-base leading-7 text-text-primary/80 lg:mt-6 lg:text-lg lg:leading-8">{project.description}</p>
          </div>
          <span className="hidden items-center gap-2 font-semibold text-text-primary lg:inline-flex">
            View project <ArrowOut size={18} />
          </span>
        </div>
        <div className="overflow-hidden rounded-card" data-project-image>
          <ProjectPreview image={project.image} />
        </div>
      </PageLink>
    </motion.li>
  );
}
