"use client";

import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, wrap } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import { PageLink } from "@/components/page-link";
import { projects } from "@/data/projects";

/** Pixels per millisecond the strip drifts on its own. */
const drift = 0.04;

/** Real project screens that drift past and can be dragged. The list is drawn twice so the loop has no seam. */
export function ProjectStrip({ playing }: { playing: boolean }) {
  const reduceMotion = useReducedMotion();
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const inView = useInView(viewRef);
  const x = useMotionValue(0);
  const speed = useRef(0);
  const held = useRef(false);
  const dragged = useRef(false);

  const move = (distance: number) => {
    const half = (trackRef.current?.scrollWidth ?? 0) / 2;
    if (half > 0) x.set(wrap(-half, 0, x.get() + distance));
  };

  useAnimationFrame((_, delta) => {
    if (!inView || held.current) return;
    const step = Math.min(delta, 50);
    // A flick keeps gliding and slows down until only the drift is left.
    speed.current *= Math.pow(0.996, step);
    if (Math.abs(speed.current) < 0.01) speed.current = 0;
    const base = playing && !reduceMotion ? -drift : 0;
    if (base || speed.current) move((base + speed.current) * step);
  });

  return (
    <div className="overflow-clip" ref={viewRef}>
      <motion.ul
        aria-label="Recent projects"
        className="flex w-max cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onBlur={() => (held.current = false)}
        onClickCapture={(event) => {
          if (dragged.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onFocus={(event) => {
          if (!event.target.matches(":focus-visible")) return;
          // Keyboard focus: stop, and bring the focused project on screen.
          held.current = true;
          speed.current = 0;
          const item = event.target.closest("li");
          if (item) x.set(-Math.max(0, item.offsetLeft - 24));
        }}
        onPan={(_, info) => move(info.delta.x)}
        onPanEnd={(_, info) => {
          held.current = false;
          speed.current = Math.max(-2, Math.min(2, info.velocity.x / 1000));
          window.setTimeout(() => (dragged.current = false), 0);
        }}
        onPanStart={() => {
          held.current = true;
          dragged.current = true;
          speed.current = 0;
        }}
        ref={trackRef}
        style={{ x }}
      >
        {[false, true].flatMap((copy) =>
          projects.map((project, index) => (
            <li aria-hidden={copy || undefined} className="shrink-0 pr-3 sm:pr-5" key={`${project.slug}-${copy}`}>
              <PageLink
                aria-label={`View ${project.name}`}
                className="project-preview-link strip-card"
                draggable={false}
                href={project.href}
                tabIndex={copy ? -1 : undefined}
              >
                <span className="absolute inset-0" data-project-image>
                  <Image
                    alt=""
                    className="object-cover object-top"
                    draggable={false}
                    fill
                    priority={!copy && index < 3}
                    sizes="(min-width: 640px) 544px, 300px"
                    src={project.image.src}
                  />
                </span>
              </PageLink>
            </li>
          )),
        )}
      </motion.ul>
    </div>
  );
}
