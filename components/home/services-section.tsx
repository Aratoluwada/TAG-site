"use client";

import Image from "next/image";
import { useState } from "react";

import { PageLink } from "@/components/page-link";
import { RevealText } from "@/components/reveal-text";
import { ArrowOut } from "@/components/ui/icons";
import { services } from "@/data/home";
import { getProject } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Services as rows that open to show what's included and a real project. */
export function ServicesSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="services-title" className="section">
      <div className="page-shell">
        <h2 className="display-title" id="services-title"><RevealText lines={["Four things", "we do well."]} /></h2>

        <div className="mt-14 border-b border-border sm:mt-20">
          {services.map((service, index) => {
            const isOpen = open === index;
            const example = getProject(service.example);

            return (
              <div className="border-t border-border" key={service.title}>
                <h3>
                  <button
                    aria-controls={`service-panel-${index}`}
                    aria-expanded={isOpen}
                    className={cn(
                      "flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.75rem,8vw,2.75rem)] font-semibold uppercase leading-none tracking-[-0.015em] transition-colors duration-300 sm:py-8 lg:text-[clamp(3rem,5vw,5rem)]",
                      isOpen ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
                    )}
                    id={`service-button-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    type="button"
                  >
                    {service.title}
                    <span aria-hidden="true" className={cn("service-toggle", isOpen && "is-open")} />
                  </button>
                </h3>

                <div
                  aria-labelledby={`service-button-${index}`}
                  className={cn("service-panel", isOpen && "is-open")}
                  id={`service-panel-${index}`}
                  role="region"
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="grid gap-8 pb-10 md:grid-cols-[1fr_1fr] md:gap-14 lg:pb-14">
                      <div>
                        <p className="max-w-md text-lg leading-8 text-text-primary sm:text-xl">{service.description}</p>
                        <ul aria-label={`${service.title} services`} className="mt-6 flex flex-wrap gap-2.5">
                          {service.offerings.map((offering) => (
                            <li className="rounded-full border border-border px-4 py-2 text-sm text-text-primary/90" key={offering}>{offering}</li>
                          ))}
                        </ul>
                      </div>
                      {example && (
                        <PageLink className="group block" href={example.href}>
                          <span className="relative block aspect-[16/9] overflow-hidden rounded-card bg-surface" data-project-image>
                            <Image alt={example.image.alt} className="object-cover object-top" fill sizes="(min-width: 768px) 45vw, 100vw" src={example.image.src} />
                          </span>
                          <span className="mt-4 flex items-center gap-2 text-sm font-medium text-text-primary underline-offset-4 group-hover:underline">
                            See it in {example.name} <ArrowOut size={15} />
                          </span>
                        </PageLink>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
