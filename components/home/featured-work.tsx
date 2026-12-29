"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { ProjectPreview } from "@/components/home/project-preview";
import { buttonVariants } from "@/components/ui/button";
import { ArrowOut } from "@/components/ui/icons";
import { featuredProjects, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const revealTransition = { duration: 0.7, ease: [0.16, 1, 0.3, 1] } as const;

export function FeaturedWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="featured-work-title" className="section overflow-hidden">
      <div className="page-shell">
        <motion.div
          className="max-w-4xl"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          transition={revealTransition}
          viewport={{ once: true, amount: 0.35 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="eyebrow">Selected work</p>
          <h2
            className="mt-5 max-w-3xl font-display text-[clamp(3.6rem,9vw,8.5rem)] font-bold uppercase leading-[0.79] tracking-[-0.03em] text-text-primary"
            id="featured-work-title"
          >
            WORK THAT
            <br />
            SPEAKS.
          </h2>
          <p className="mt-8 max-w-xl text-base leading-7 text-text-secondary sm:mt-10 sm:text-lg sm:leading-8">
            A few of the sites and products we have designed and built. Every screenshot is the real thing.
          </p>
        </motion.div>

        <div className="mt-20 space-y-24 sm:mt-28 sm:space-y-36 lg:mt-36 lg:space-y-44">
          {featuredProjects.map((project, index) => {
            const reversed = index % 2 === 1;

            return (
              <motion.article
                className={cn(
                  "grid gap-8 lg:items-center lg:gap-16 xl:gap-24",
                  reversed ? "lg:grid-cols-[minmax(19rem,0.65fr)_minmax(0,1.35fr)]" : "lg:grid-cols-[minmax(0,1.35fr)_minmax(19rem,0.65fr)]",
                )}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                key={project.slug}
                transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.04 }}
                viewport={{ once: true, amount: 0.16 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <Link
                  aria-label={`View ${project.name}`}
                  className={cn("project-preview-link group", reversed && "lg:order-2")}
                  href={project.href}
                >
                  <ProjectPreview image={project.image} />
                  
                  <span aria-hidden="true" className="project-preview-arrow">
                    <ArrowOut size={21} />
                  </span>
                </Link>

                <div className={cn("lg:max-w-md", reversed && "lg:order-1 lg:justify-self-end")}> 
                  <div className="flex items-center gap-4">
                    <span className="font-display text-xs tracking-[0.14em] text-text-secondary">0{index + 1}</span>
                    <span className="h-px w-8 bg-border" />
                    <p className="eyebrow">{project.category}</p>
                  </div>

                  <h3 className="mt-6 font-display text-[clamp(2.2rem,11.5vw,3.4rem)] lg:text-[clamp(2.2rem,3.7vw,3.3rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em] text-text-primary">
                    {project.name}
                  </h3>

                  <p className="mt-6 max-w-sm text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
                    {project.description}
                  </p>

                  {project.technologies && (
                    <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-[0.1em] text-text-secondary/80" aria-label={`${project.name} technologies`}>
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  )}

                  <Link className="project-link mt-8" href={project.href}>
                    View project
                    <ArrowOut size={17} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="mt-24 border-t border-border pt-8 sm:mt-32 sm:pt-10"
          initial={reduceMotion ? false : { opacity: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          viewport={{ once: true, amount: 0.5 }}
          whileInView={{ opacity: 1 }}
        >
          <Link className={buttonVariants({ variant: "primary" })} href="/work">
            View all {projects.length} projects <ArrowOut size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
