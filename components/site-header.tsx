"use client";

import { PageLink } from "@/components/page-link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { navigation } from "@/data/navigation";
import { buttonVariants } from "@/components/ui/button";
import { ArrowOut, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="page-shell flex h-20 items-center justify-between">
        <BrandLogo />
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm text-text-secondary md:flex">
          {navigation.map((item) => (
            <PageLink aria-current={isCurrent(item.href) ? "page" : undefined}
              className="py-2 decoration-2 underline-offset-8 hover:text-text-primary hover:underline aria-[current=page]:text-text-primary aria-[current=page]:underline"
              href={item.href} key={item.href}>
              {item.label}
            </PageLink>
          ))}
        </nav>
        <PageLink className={cn(buttonVariants({ variant: "primary", size: "sm" }), "hidden md:inline-flex")} href="/contact">
          Let&apos;s build <ArrowOut size={14} />
        </PageLink>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          className="inline-flex size-11 items-center justify-center rounded-control border border-border text-text-primary md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      <nav
        aria-label="Mobile navigation"
        className={cn(
          "absolute inset-x-0 top-full z-50 border-b border-border bg-background transition-[max-height,opacity,visibility] duration-300 ease-out md:hidden",
          // Tall enough for the bigger links, and scrolls instead of clipping on short phones.
          isOpen
            ? "max-h-[calc(100svh-5rem)] overflow-y-auto opacity-100"
            : "pointer-events-none invisible max-h-0 overflow-hidden border-transparent opacity-0",
        )}
        id="mobile-navigation"
      >
        <div className="page-shell flex flex-col py-4">
          {navigation.map((item) => (
            <PageLink
              className="border-b border-border py-4 font-display text-[1.875rem] font-semibold uppercase leading-none tracking-[-0.02em] text-text-primary "
              href={item.href}
              key={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </PageLink>
          ))}
          <PageLink className={cn(buttonVariants({ variant: "primary" }), "mt-6 w-full")} href="/contact" onClick={() => setIsOpen(false)}>
            Let&apos;s build <ArrowOut size={14} />
          </PageLink>
        </div>
      </nav>
    </header>
  );
}
