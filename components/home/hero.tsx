"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { ProjectStrip } from "@/components/home/project-strip";
import { PageLink } from "@/components/page-link";
import { RevealText } from "@/components/reveal-text";
import { buttonVariants } from "@/components/ui/button";
import { ArrowOut } from "@/components/ui/icons";

const audiences = ["schools.", "churches.", "businesses.", "events.", "you."];

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [playing, setPlaying] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % audiences.length), 2400);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section aria-labelledby="hero-title" className="flex min-h-[calc(100svh-5rem)] flex-col justify-between gap-8 overflow-clip pb-5 pt-10 lg:pt-12">
      <div className="page-shell">
        <h1 className="hero-title font-display uppercase text-text-primary" id="hero-title">
          <RevealText lines={["We build what", "should exist"]} onLoad />
          <span className="sr-only"> for schools, churches, businesses, events and you.</span>
          <span aria-hidden="true" className="flex gap-[0.24em]">
            <span>for</span>
            <span className="word-mask relative text-brand-soft">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  animate={{ y: "0%" }}
                  className="inline-block whitespace-nowrap"
                  exit={{ y: "-115%" }}
                  initial={{ y: "115%" }}
                  key={audiences[index]}
                  transition={{ duration: 0.7, ease }}
                >
                  {audiences[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </h1>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 flex flex-col gap-6 lg:mt-9 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.7, ease, delay: 0.35 }}
        >
          <p className="max-w-[34rem] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            TAG Studio designs and builds websites and web platforms for people with something to say.
          </p>
          <div className="flex flex-wrap gap-3">
            <PageLink className={buttonVariants({ variant: "primary" })} href="/contact">
              Start a project <ArrowOut size={16} />
            </PageLink>
            <PageLink className={buttonVariants({ variant: "secondary" })} href="/work">See our work</PageLink>
          </div>
        </motion.div>
      </div>

      <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 60 }} transition={{ duration: 0.9, ease, delay: 0.45 }}>
        <ProjectStrip playing={playing} />
        <div className="page-shell mt-2 flex items-center justify-between text-sm text-text-secondary">
          <p>Drag to look around, or open a project.</p>
          <button className="min-h-11 shrink-0 pl-4 underline-offset-4 hover:underline motion-reduce:hidden" onClick={() => setPlaying((value) => !value)} type="button">
            {playing ? "Pause motion" : "Play motion"}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
