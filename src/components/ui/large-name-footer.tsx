"use client";

import Link from "next/link";

import { siteConfig } from "@/content/site";
import { Icons } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { ParticleButton } from "@/components/ui/particle-button";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground px-4 py-12 text-background md:px-6">
      <div className="container mx-auto">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="mb-2 md:mb-0">
            <Link href="/" className="flex items-center gap-2">
              <Icons.logo className="w-8" />
              <h2 className="text-lg font-bold">{siteConfig.brand.name}</h2>
            </Link>

            <h1 className="mt-4 text-background/80">
              {siteConfig.brand.legalName}
              {" "}
              <span className="text-primary">
                <Link href={siteConfig.nav.action.href}>{siteConfig.nav.action.label}</Link>
              </span>
            </h1>

            <div className="mt-2">
              <ParticleButton asChild>
                <Link href={siteConfig.nav.action.href}>
                  {siteConfig.nav.action.label}
                  <Icons.twitter className="ml-2 w-3.5" />
                </Link>
              </ParticleButton>
            </div>

            <p className="mt-5 text-sm text-background/60">
              © {year} {siteConfig.brand.name}. All rights reserved.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 font-semibold text-background">Pages</h3>
              <ul className="space-y-2">
                {siteConfig.footer.links.quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-background/70 hover:text-background"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-background">Socials</h3>
              <ul className="space-y-2">
                {siteConfig.footer.socialMedia.map((p) => (
                  <li key={p} className="text-background/70">
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-background">Legal</h3>
              <ul className="space-y-2">
                {siteConfig.footer.links.information.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-background/70 hover:text-background"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-background">Contact</h3>
              <ul className="space-y-2">
                <li className="text-background/70">{siteConfig.footer.contact.email}</li>
                <li className="text-background/70">{siteConfig.footer.contact.phone}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex w-full items-center justify-center">
          <h1 className="select-none bg-gradient-to-b from-background/40 to-background/10 bg-clip-text text-center text-3xl font-bold text-transparent md:text-5xl lg:text-[10rem]">
            {siteConfig.brand.name}
          </h1>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
