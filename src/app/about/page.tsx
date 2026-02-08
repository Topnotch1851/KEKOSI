import Link from "next/link";

import { siteConfig } from "@/content/site";
import { Gallery4, type Gallery4Item } from "@/components/ui/gallery4";

export default function AboutPage() {
  const { mission, vision } = siteConfig.sections.missionVision;
  const { differentiators } = siteConfig.sections;

  const galleryImages = [
    "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  ];

  const galleryItems: Gallery4Item[] = differentiators.points.map((p, idx) => ({
    id: p.title.replace(/\s+/g, "-").toLowerCase(),
    title: p.title,
    description: p.content,
    href: "/contact",
    image: galleryImages[idx % galleryImages.length],
  }));

  return (
    <div className="space-y-12">
      <div className="space-y-3">
        <h1 className="font-sans text-4xl tracking-tight md:text-5xl">About</h1>
        <p className="max-w-2xl text-base leading-7 text-foreground/70">
          {siteConfig.brand.tagline}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-lg border border-foreground/10 bg-background p-6">
          <h2 className="font-sans text-2xl tracking-tight">{mission.title}</h2>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            {mission.content}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {mission.focusKeywords.map((k) => (
              <span
                key={k}
                className="rounded-full border border-foreground/15 px-3 py-1 text-xs text-foreground/70"
              >
                {k}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-foreground/10 bg-background p-6">
          <h2 className="font-sans text-2xl tracking-tight">{vision.title}</h2>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            {vision.content}
          </p>
          <div className="mt-4">
            <Link
              href={vision.cta.href}
              className="inline-flex items-center justify-center rounded-md border border-foreground/15 px-4 py-2 text-sm text-foreground/80 hover:bg-foreground/5"
            >
              {vision.cta.label}
            </Link>
          </div>
        </section>
      </div>

      <Gallery4
        title={differentiators.headline}
        description="Discover why industry leaders trust Kekosi to drive transformation and unlock measurable growth."
        items={galleryItems}
      />
    </div>
  );
}
