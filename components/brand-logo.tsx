import Link from "next/link";

import { cn } from "@/lib/utils";

/** The TAG mark, on a 1200 x 1200 grid. Drawn in the current text colour. */
const markPath =
  "M254 0H946A254 254 0 0 1 1200 254V1200H800A200 200 0 0 0 400 1200H0V254A254 254 0 0 1 254 0ZM600 116A56 56 0 1 0 600 228A56 56 0 1 0 600 116ZM600 412A200 200 0 1 0 600 812A200 200 0 1 0 600 412Z";

/** The TAG wordmark, positioned to the right of the mark on the same grid. */
const wordPath =
  "M1290 189H1990L1630 983H1557V385H1290ZM2095 424L1970 716H2221ZM1915 837H2277L2344 983H1849ZM2961 253C2880 205 2780 174 2655 174C2410 174 2235 340 2235 585C2235 825 2425 992 2680 992C2790 992 2880 965 2961 923V550H2635V715H2775V803C2745 810 2715 812 2685 812C2540 812 2443 715 2443 585C2443 460 2535 368 2680 368C2780 368 2870 400 2961 456Z";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" fillRule="evenodd" viewBox="0 0 1200 1200">
      <path d={markPath} />
    </svg>
  );
}

type BrandLogoProps = {
  className?: string;
  size?: "header" | "footer";
};

/** Mark plus wordmark. Always white, because it only ever sits on brand purple. */
export function BrandLogo({ className, size = "header" }: BrandLogoProps) {
  return (
    <Link aria-label="TAG Studio home" className={cn("inline-flex shrink-0 items-center text-white", className)} href="/">
      <svg
        aria-hidden="true"
        className={cn("w-auto", size === "footer" ? "h-16 sm:h-20" : "h-9 sm:h-10")}
        fill="currentColor"
        fillRule="evenodd"
        viewBox="0 0 2962 1200"
      >
        <path d={markPath} />
        <path d={wordPath} />
      </svg>
    </Link>
  );
}
