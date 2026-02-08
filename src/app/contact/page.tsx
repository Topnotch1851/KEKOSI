import Link from "next/link";

import { siteConfig } from "@/content/site";

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { intent?: string };
}) {
  const intent = searchParams?.intent;

  return (
    <div className="space-y-12">
      <div className="space-y-3">
        <h1 className="font-sans text-4xl tracking-tight md:text-5xl">Contact</h1>
        <p className="max-w-2xl text-base leading-7 text-foreground/70">
          {intent === "consultation"
            ? "Initiate your consultation—tell us what you’re solving for, and we’ll respond with next steps."
            : "Reach out and we’ll respond promptly."}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-lg border border-foreground/10 bg-background p-6">
          <h2 className="font-sans text-2xl tracking-tight">Direct</h2>
          <div className="mt-4 space-y-2 text-sm text-foreground/80">
            <div>
              Email: <span className="text-foreground/70">{siteConfig.footer.contact.email}</span>
            </div>
            <div>
              Phone: <span className="text-foreground/70">{siteConfig.footer.contact.phone}</span>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-foreground/10 bg-background p-6">
          <h2 className="font-sans text-2xl tracking-tight">Next step</h2>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            {siteConfig.brand.tagline}
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link
              href={siteConfig.sections.hero.ctaPrimary.href}
              className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent/90"
            >
              {siteConfig.sections.hero.ctaPrimary.label}
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-md border border-foreground/15 px-4 py-2 text-sm text-foreground/80 hover:bg-foreground/5"
            >
              View Services
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
