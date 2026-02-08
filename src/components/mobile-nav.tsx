"use client";

import { useRef } from "react";
import Link from "next/link";

import type { NavItem } from "@/components/site-nav-links";
import { SiteNavLinks } from "@/components/site-nav-links";

export function MobileNav({
  items,
  action,
}: {
  items: readonly NavItem[];
  action: { label: string; href: string };
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const close = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <details ref={detailsRef} className="group relative">
      <summary className="list-none rounded-md border border-foreground/15 px-3 py-2 text-sm text-foreground/80 hover:bg-foreground/5 cursor-pointer">
        Menu
      </summary>
      <div className="absolute right-0 mt-2 w-64 rounded-md border border-foreground/10 bg-background p-2 shadow-xl z-50">
        <SiteNavLinks items={items} onNavigate={close} />
        <div className="mt-2">
          <Link
            href={action.href}
            onClick={close}
            className="inline-flex w-full items-center justify-center rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground hover:bg-accent/90"
          >
            {action.label}
          </Link>
        </div>
      </div>
    </details>
  );
}
