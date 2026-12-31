"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { RevealText } from "@/components/reveal-text";

const steps = [
  { title: "Discover", body: "We start with your idea, the people it is for, and what a good result looks like to you." },
  { title: "Design", body: "You see the direction before we write the code, so changes are easy while they are still cheap." },
  { title: "Build", body: "The design becomes a working site, checked on phones as well as big screens." },
  { title: "Launch", body: "We put it live, check it properly, and hand over everything you need to run it." },
];

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="section">
      <div className="page-shell">
        <h2 className="display-title" id="process-title"><RevealText lines={["From idea", "to launch."]} /></h2>
        <ol className="mt-14 sm:mt-20">
          {steps.map((step) => <Step key={step.title} {...step} />)}
        </ol>
      </div>
    </section>
  );
}

/** Lights up, and its line fills with the accent colour, as it reaches the middle of the screen. */
function Step({ title, body }: { title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.5"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.45, 1]);

  return (
    <li className="relative border-t border-border" ref={ref}>
      <motion.span aria-hidden="true" className="absolute inset-x-0 -top-px h-0.5 origin-left bg-brand-soft" style={{ scaleX: scrollYProgress }} />
      <motion.div className="grid gap-4 py-9 sm:py-12 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-14" style={{ opacity }}>
        <h3 className="font-display text-[clamp(2.75rem,14vw,4.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-text-primary lg:text-[clamp(4.5rem,8.5vw,8.5rem)]">
          {title}
        </h3>
        <p className="max-w-lg text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">{body}</p>
      </motion.div>
    </li>
  );
}
