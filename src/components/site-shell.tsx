import Link from "next/link";

import { siteConfig } from "@/content/site";
import { KekosiLogo } from "@/components/kekosi-logo";
import { MobileNav } from "@/components/mobile-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavLinks } from "@/components/site-nav-links";
import { ParticleButton } from "@/components/ui/particle-button";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-foreground/10 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <KekosiLogo className="inline-flex shrink-0" />

          <div className="hidden flex-1 items-center justify-center lg:flex">
            <SiteNavLinks items={siteConfig.nav.items} variant="horizontal" />
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <ParticleButton asChild>
              <Link
                href={siteConfig.nav.action.href}
                className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
              >
                {siteConfig.nav.action.label}
              </Link>
            </ParticleButton>
          </div>

          <div className="lg:hidden">
            <MobileNav items={siteConfig.nav.items} action={siteConfig.nav.action} />
          </div>
        </div>
      </header>

      <div className="pt-[65px]">
        <main className="mx-auto max-w-6xl px-4 py-6 lg:px-6 lg:py-10">
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
