"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = {
  label: string;
  href: string;
};

export function SiteNavLinks({
  items,
  onNavigate,
  variant = "vertical",
}: {
  items: readonly NavItem[];
  onNavigate?: () => void;
  variant?: "vertical" | "horizontal";
}) {
  const pathname = usePathname();

  return (
    <nav className={variant === "horizontal" ? "flex items-center gap-2" : "flex flex-col gap-1"}>
      {items.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={[
              "rounded-md px-3 py-2 text-sm transition-colors",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground",
            ].join(" ")}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
