"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type MouseEvent, type ReactNode } from "react";

type Navigate = (href: string, from?: HTMLElement | null) => void;

const NavigateContext = createContext<Navigate | null>(null);

/** The name shared by a clicked project image and the image at the top of its page, so one grows into the other. */
export const projectImageTransition = "project-image";

/** Longest we hold the old page on screen while the next one loads. After this, navigation finishes without animating. */
const maxWait = 900;

/** Animates page changes with the browser's View Transitions API. Browsers without it navigate as normal. */
export function PageTransitions({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const finish = useRef<(() => void) | null>(null);

  useEffect(() => {
    finish.current?.();
    finish.current = null;
  }, [pathname]);

  const navigate = useCallback<Navigate>(
    (href, from) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduced) return router.push(href);

      const image = from?.querySelector<HTMLElement>("[data-project-image]");
      document.querySelectorAll<HTMLElement>("[data-project-image]").forEach((element) => {
        element.style.viewTransitionName = element === image ? projectImageTransition : "none";
      });

      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finish.current = resolve;
            window.setTimeout(resolve, maxWait);
            router.push(href);
          }),
      );
      // A skipped animation (for example, a hidden tab) is fine: the page still changes.
      transition.ready.catch(() => {});
      transition.finished.catch(() => {});
    },
    [router],
  );

  return <NavigateContext.Provider value={navigate}>{children}</NavigateContext.Provider>;
}

type PageLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Use in place of next/link for links between pages. */
export function PageLink({ href, onClick, ...props }: PageLinkProps) {
  const navigate = useContext(NavigateContext);
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || !navigate || href === pathname) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href, event.currentTarget);
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
