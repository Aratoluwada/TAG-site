"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { RevealText } from "@/components/reveal-text";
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
  /** Fills the screen. */
  tall?: boolean;
  before?: ReactNode;
  children?: ReactNode;
};

/** The large heading that opens every page. */
export function BrandHero({ id, eyebrow, title, tall = false, before, children }: BrandHeroProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn("flex", tall ? "min-h-[calc(100svh-5rem)]" : "min-h-[calc(74svh-5rem)]")}
    >
      <div className="page-shell flex w-full flex-col justify-end pb-14 pt-20 sm:pb-18 lg:pb-20 lg:pt-28">
        {before}
        <motion.p className="eyebrow mb-7" {...reveal(0.04)}>{eyebrow}</motion.p>
        <h1
          className={cn(
            "font-display font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-text-primary",
            tall
              ? "text-[clamp(2.5rem,12vw,5rem)] sm:text-[clamp(3.5rem,9.4vw,8.75rem)]"
              : "text-[clamp(2.25rem,11vw,4.5rem)] sm:text-[clamp(3rem,8.6vw,7.75rem)]",
          )}
          id={id}
        >
          <RevealText lines={title} onLoad />
        </h1>
        {children && <motion.div className="mt-10 lg:mt-12" {...reveal(0.28)}>{children}</motion.div>}
      </div>
    </section>
  );
}
