import { notFound } from "next/navigation";
import { siteConfig } from "@/content/site";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: { slug: string };
}

export default function DifferentiatorPage({ params }: PageProps) {
  const item = siteConfig.sections.differentiators.points.find(
    (p) => p.title.replace(/\s+/g, "-").toLowerCase() === params.slug
  );

  if (!item) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <Button variant="ghost" asChild className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </Button>

      <header className="mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          {item.title}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {item.content}
        </p>
      </header>

      <section className="space-y-8">
        <div className="rounded-lg border border-foreground/10 bg-muted/30 p-8">
          <h2 className="text-2xl font-semibold mb-4">How Kekosi Delivers This Value</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Our strategic approach combines deep industry expertise with innovative solutions 
            tailored to your unique business context. We work closely with your team to identify 
            opportunities, implement changes, and measure results.
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li>• Comprehensive analysis and strategic planning</li>
            <li>• Customized implementation roadmap</li>
            <li>• Ongoing support and optimization</li>
            <li>• Measurable outcomes and ROI tracking</li>
          </ul>
        </div>

        <div className="rounded-lg border border-foreground/10 bg-background p-8">
          <h2 className="text-2xl font-semibold mb-4">Why This Matters for Your Business</h2>
          <p className="text-muted-foreground leading-relaxed">
            In today's competitive landscape, having the right strategic partner can be the difference 
            between growth and stagnation. Kekosi brings proven methodologies and local insights that 
            help businesses across Africa and beyond achieve their transformation goals.
          </p>
        </div>
      </section>

      <footer className="mt-16 border-t border-foreground/10 pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Ready to transform your business with {item.title.toLowerCase()}?
          </p>
          <Button asChild>
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </footer>
    </article>
  );
}
