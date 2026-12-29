import Image from "next/image";

import type { ProjectImage } from "@/data/projects";

/** A project screenshot. The frame pulses softly until the image covers it. */
export function ProjectPreview({ image }: { image: ProjectImage }) {
  return (
    <div className="project-preview">
      <Image alt={image.alt} className="object-cover object-top" fill sizes="(min-width: 1024px) 66vw, 100vw" src={image.src} />
    </div>
  );
}
