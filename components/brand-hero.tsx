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
  /** Project pages turn the mark off so long titles stay clear. */
  mark?: boolean;
  before?: ReactNode;
  children?: ReactNode;
};

/** Opens every page: dark, with the TAG mark in brand purple cropped into the corner. */
export function BrandHero({ id, eyebrow, title, tall = false, mark = true, before, children }: BrandHeroProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn("relative isolate flex overflow-hidden", tall ? "min-h-[calc(100svh-5rem)]" : "min-h-[calc(74svh-5rem)]")}
    >
      {mark && <BrandMark
        className={cn(
          "pointer-events-none absolute -z-10 text-brand",
          "right-5 top-6 w-[24vw]",
          tall ? "sm:-bottom-[14%] sm:-right-[5%] sm:top-auto sm:w-[42vw] lg:w-[min(38vw,38rem)]" : "sm:right-8 sm:top-[12%] sm:w-[26vw] lg:right-12 lg:w-[min(26vw,24rem)]",
        )}
      />}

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
