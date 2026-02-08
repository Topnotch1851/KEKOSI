"use client";

import Link from "next/link";
import { siteConfig } from "@/content/site";

export function AboutSection() {
    const { mission, vision } = siteConfig.sections.missionVision;

    return (
        <section className="space-y-6 py-6">
            <div className="space-y-4">
                <h2 className="text-3xl tracking-tighter md:text-4xl lg:text-5xl font-normal">
                    About Kekosi
                </h2>
                <p className="max-w-2xl text-base leading-7 text-foreground/70 md:text-lg md:leading-8">
                    {siteConfig.brand.tagline}
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-foreground/10 bg-background p-6 space-y-4">
                    <h3 className="font-sans text-xl md:text-2xl tracking-tight">{mission.title}</h3>
                    <p className="text-sm leading-6 text-foreground/70 md:text-base">
                        {mission.content}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {mission.focusKeywords.map((k) => (
                            <span
                                key={k}
                                className="rounded-full border border-foreground/15 px-3 py-1 text-xs text-foreground/70"
                            >
                                {k}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="rounded-lg border border-foreground/10 bg-background p-6 space-y-4">
                    <h3 className="font-sans text-xl md:text-2xl tracking-tight">{vision.title}</h3>
                    <p className="text-sm leading-6 text-foreground/70 md:text-base">
                        {vision.content}
                    </p>
                    <div className="pt-2">
                        <Link
                            href={vision.cta.href}
                            className="inline-flex items-center justify-center rounded-md border border-foreground/15 px-4 py-2 text-sm text-foreground/80 transition-colors hover:bg-foreground/5"
                        >
                            {vision.cta.label}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
