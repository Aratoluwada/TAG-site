"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";

const word = {
  hidden: { y: "115%" },
  shown: { y: "0%", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

type RevealTextProps = {
  /** Each entry is its own line. */
  lines: readonly string[];
  /** Play on page load instead of when scrolled into view. */
  onLoad?: boolean;
  /** Index of a line to set in the accent colour. */
  accent?: number;
};

/** Heading text whose words rise into place from behind a straight edge. Place it inside the heading tag. */
export function RevealText({ lines, onLoad = false, accent }: RevealTextProps) {
  return (
    <motion.span
      className="block"
      initial="hidden"
      transition={{ staggerChildren: 0.06, delayChildren: onLoad ? 0.05 : 0 }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.06 } } }}
      {...(onLoad ? { animate: "shown" } : { whileInView: "shown", viewport: { once: true, amount: 0.3 } })}
    >
      {lines.map((line, lineIndex) => (
        <span className={lineIndex === accent ? "block text-brand-soft" : "block"} key={line}>
          {line.split(" ").map((text, index) => (
            <Fragment key={`${text}-${index}`}>
              {index > 0 && " "}
              <span className="word-mask">
                <motion.span className="inline-block" variants={word}>{text}</motion.span>
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </motion.span>
  );
}
