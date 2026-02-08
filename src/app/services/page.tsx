import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/content/site";
import { ServiceIcon } from "@/components/illustrations";

export default function ServicesPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-3">
        <h1 className="font-sans text-4xl tracking-tight md:text-5xl">
          Services
        </h1>
        <p className="max-w-2xl text-base leading-7 text-foreground/70">
          {siteConfig.sections.services.headline}
        </p>
      </div>

      <div className="columns-1 gap-6 md:columns-2">
        {siteConfig.sections.services.items.map((item) => (
          <div
            key={item.title}
            className="mb-6 break-inside-avoid rounded-lg border border-foreground/10 bg-background p-6"
          >
            <div className="relative mb-4 overflow-hidden rounded-md border border-foreground/10 bg-foreground/5">
              <div className="absolute inset-0 bg-gradient-to-tr from-background/70 via-background/10 to-transparent" />
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
                sizes="(min-width: 768px) 45vw, 100vw"
              />
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-md border border-foreground/10 bg-foreground/5 p-2 text-foreground/80">
                <ServiceIcon name={item.icon} className="h-5 w-5" />
              </div>
              <div className="font-sans text-xl tracking-tight">{item.title}</div>
            </div>
            <p className="mt-2 text-sm leading-6 text-foreground/70">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-foreground/10 bg-background p-6">
        <div className="font-sans text-xl tracking-tight">Ready to begin?</div>
        <p className="mt-2 text-sm leading-6 text-foreground/70">
          Initiate a consultation and we’ll map a practical path from clarity to execution.
        </p>
        <div className="mt-4">
          <Link
            href={siteConfig.sections.hero.ctaPrimary.href}
            className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent/90"
          >
            {siteConfig.sections.hero.ctaPrimary.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
