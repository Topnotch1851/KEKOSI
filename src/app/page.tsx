"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { siteConfig } from "@/content/site";
import { Gallery4, type Gallery4Item } from "@/components/ui/gallery4";
import {
  MonogramAvatar,
  QuoteMark,
  ServiceIcon,
} from "@/components/illustrations";
import { TestimonialsDemo } from "@/components/testimonials-demo";
import { ParticleButtonDemo } from "@/components/particle-button-demo";
import { ParticleButton } from "@/components/ui/particle-button";
import { AboutSection } from "@/components/about-section";
import { ScrollReveal, ScrollRevealStagger } from "@/components/scroll-animations";
import { Meteors } from "@/components/ui/meteors";

export default function Home() {
  const { hero, services, socialProof, differentiators } = siteConfig.sections;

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
    href: `/differentiators/${p.title.replace(/\s+/g, "-").toLowerCase()}`,
    image: galleryImages[idx % galleryImages.length],
  }));

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      {/* Hero Section - reduced padding */}
      <section className="relative py-6 md:py-8 space-y-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Meteors number={20} />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10 relative z-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-medium uppercase tracking-[0.25em] text-foreground/70">
              {hero.seoFocus}
            </div>
            <h1 className="font-sans text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              {hero.headline}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-foreground/70 md:text-lg md:leading-8">
              {hero.subheadline}
            </p>
          </div>

          <div className="relative flex h-[300px] w-full items-center justify-center lg:hidden">
            {/* Animated Yellow Circle */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="pointer-events-none absolute z-0 h-[280px] w-[280px] rounded-full bg-yellow-400/90"
            />

            {/* Animated Portrait Image */}
            <motion.img
              src="https://ik.imagekit.io/fpxbgsota/image%2013.png?updatedAt=1753531863793"
              alt="A portrait of a person in a black turtleneck, in profile."
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="relative z-10 h-auto w-48 object-cover"
            />
          </div>

          <div className="hidden lg:flex relative h-[420px] w-full justify-center items-center">
            {/* Animated Yellow Circle */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute z-0 h-[380px] w-[380px] lg:h-[420px] lg:w-[420px] rounded-full bg-yellow-400/90"
            />

            {/* Animated Portrait Image */}
            <motion.img
              src="https://ik.imagekit.io/fpxbgsota/image%2013.png?updatedAt=1753531863793"
              alt="A portrait of a person in a black turtleneck, in profile."
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="relative z-10 h-auto w-56 object-cover lg:w-64 scale-110"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row relative z-20">
          <ParticleButton asChild>
            <Link
              href={hero.ctaPrimary.href}
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              {hero.ctaPrimary.label}
            </Link>
          </ParticleButton>
          <ParticleButton asChild variant="outline">
            <Link
              href={hero.ctaSecondary.href}
              className="inline-flex items-center justify-center rounded-md border border-foreground/15 px-5 py-3 text-sm text-foreground/80 transition-colors hover:bg-foreground/5"
            >
              {hero.ctaSecondary.label}
            </Link>
          </ParticleButton>
        </div>
      </section>

      {/* About Section with scroll animation */}
      <ScrollReveal animation="fadeUp">
        <AboutSection />
      </ScrollReveal>

      {/* Testimonials Section with scroll animation */}
      <ScrollReveal animation="fadeUp" delay={0.1}>
        <TestimonialsDemo />
      </ScrollReveal>

      {/* Services Section - reduced padding */}
      <ScrollReveal animation="fadeUp">
        <section className="py-6 md:py-8 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1">
              <h2 className="text-3xl tracking-tighter md:text-4xl lg:text-5xl font-normal">Services</h2>
              <p className="max-w-2xl text-sm leading-6 text-foreground/70 md:text-base md:leading-7">
                {services.headline}
              </p>
            </div>
            <ParticleButton asChild variant="outline">
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-md border border-foreground/15 px-4 py-2 text-sm text-foreground/80 hover:bg-foreground/5"
              >
                View all
              </Link>
            </ParticleButton>
          </div>

          <ScrollRevealStagger stagger={0.15} className="grid gap-4 md:grid-cols-2">
            {services.items.map((item) => (
              <article
                key={item.title}
                className="break-inside-avoid rounded-lg border border-foreground/10 bg-background p-4 md:p-5 flex flex-col h-full"
              >
                <div className="relative mb-3 overflow-hidden rounded-md border border-foreground/10 bg-foreground/5 h-40">
                  <div className="absolute inset-0 bg-gradient-to-tr from-background/70 via-background/10 to-transparent" />
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover"
                    sizes="(min-width: 768px) 45vw, 100vw"
                  />
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-md border border-foreground/10 bg-foreground/5 p-2 text-foreground/80">
                    <ServiceIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-sans text-lg tracking-tight">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-foreground/70">
                  {item.description}
                </p>
              </article>
            ))}
          </ScrollRevealStagger>
        </section>
      </ScrollReveal>

      {/* Gallery Section */}
      <ScrollReveal animation="fadeUp">
        <Gallery4 title={differentiators.headline} description="Discover why industry leaders trust Kekosi to drive transformation and unlock measurable growth." items={galleryItems} />
      </ScrollReveal>
    </div>
  );
}
