"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-logo";
import { cn } from "@/lib/utils";

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay },
});

type BrandHeroProps = {
  id: string;
  eyebrow: string;
  /** Each entry is its own line. */
  title: readonly string[];
  /** Home fills the screen; inner pages are shorter. */
  tall?: boolean;
  before?: ReactNode;
  children?: ReactNode;
};

/** The solid purple block that opens every page, with the TAG mark cropped into the corner. */
export function BrandHero({ id, eyebrow, title, tall = false, before, children }: BrandHeroProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn("on-brand relative isolate flex overflow-hidden", tall ? "min-h-[calc(100svh-5rem)]" : "min-h-[calc(74svh-5rem)]")}
    >
      <BrandMark className="pointer-events-none absolute -bottom-[14%] -right-[12%] -z-10 w-[78vw] text-brand-deep sm:-right-[5%] sm:w-[52vw] lg:w-[min(44vw,44rem)]" />

      <div className="page-shell flex w-full flex-col justify-end pb-14 pt-20 sm:pb-18 lg:pb-20 lg:pt-28">
        {before}
        <motion.p className="eyebrow mb-7" {...reveal(0.04)}>{eyebrow}</motion.p>
        <h1
          className={cn(
            "font-display font-bold uppercase leading-[0.84] tracking-[-0.03em] text-text-primary",
            tall
              ? "text-[clamp(3rem,14.5vw,5.5rem)] sm:text-[clamp(3.5rem,10.4vw,9.5rem)]"
              : "text-[clamp(2.6rem,13.5vw,5rem)] sm:text-[clamp(3.2rem,9.6vw,8.5rem)]",
          )}
          id={id}
        >
          {title.map((line, index) => (
            <motion.span className="block" key={line} {...reveal(0.1 + index * 0.07)}>{line}</motion.span>
          ))}
        </h1>
        {children && <motion.div className="mt-10 lg:mt-12" {...reveal(0.28)}>{children}</motion.div>}
      </div>
    </section>
  );
}
