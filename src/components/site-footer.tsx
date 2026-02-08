import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-background/10 bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="mb-4">
              <span className="flex items-center gap-2">
                <Image
                  src="/logo.png"
                  alt="Kekosi Logo"
                  width={120}
                  height={40}
                  className="h-10 w-auto object-contain brightness-0 invert"
                />
                <div className="leading-tight">
                  <div className="font-sans text-sm tracking-tight text-background">
                    {siteConfig.brand.name}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-background/70">
                    Consultancy
                  </div>
                </div>
              </span>
            </div>
            <div className="text-sm text-background/70">{siteConfig.brand.tagline}</div>
            <div className="text-sm">
              <div className="text-background/80">{siteConfig.footer.contact.email}</div>
              <div className="text-background/80">{siteConfig.footer.contact.phone}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="text-xs font-medium uppercase tracking-[0.2em] text-background/70">
                Quick Links
              </div>
              <div className="flex flex-col gap-2">
                {siteConfig.footer.links.quickLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="text-sm text-background/80 hover:text-background"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-medium uppercase tracking-[0.2em] text-background/70">
                Information
              </div>
              <div className="flex flex-col gap-2">
                {siteConfig.footer.links.information.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="text-sm text-background/80 hover:text-background"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-background/70">
              Social
            </div>
            <div className="flex flex-col gap-2">
              {siteConfig.footer.socialMedia.map((p) => (
                <div key={p} className="text-sm text-background/80">
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-background/10 pt-6 text-xs text-background/60 md:flex-row md:items-center md:justify-between">
          <div>
            © {year} {siteConfig.brand.name}. All rights reserved.
          </div>
        </div>

        <div className="mt-10 w-full overflow-hidden">
          <div className="flex items-center justify-center">
            <h1 className="select-none whitespace-nowrap bg-gradient-to-b from-background/40 to-background/10 bg-clip-text text-center text-5xl font-bold leading-none tracking-[0.8em] text-transparent md:text-7xl md:tracking-[0.35em] lg:text-[18rem]">
              {siteConfig.brand.name}
            </h1>
          </div>
        </div>
      </div>
    </footer>
  );
}
