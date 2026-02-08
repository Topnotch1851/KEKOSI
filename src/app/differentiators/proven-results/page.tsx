import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProvenResultsPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <Button variant="ghost" asChild className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </Button>

      <header className="mb-12 space-y-4">
        <h1 className="text-4xl tracking-tighter font-normal md:text-5xl">
          Proven Results
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Measurable impact on business transformation.
        </p>
      </header>

      <section className="space-y-8">
        <div className="rounded-lg border border-foreground/10 bg-muted/30 p-8">
          <h2 className="text-2xl font-semibold mb-4">How Kekosi Delivers This Value</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Our track record speaks for itself. We deliver measurable results that transform 
            businesses and create lasting value. Every engagement is designed to produce 
            quantifiable outcomes that matter to your bottom line.
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li>• Data-driven performance metrics</li>
            <li>• Clear ROI measurement frameworks</li>
            <li>• Before-and-after impact analysis</li>
            <li>• Continuous improvement monitoring</li>
          </ul>
        </div>

        <div className="rounded-lg border border-foreground/10 bg-background p-8">
          <h2 className="text-2xl font-semibold mb-4">Why This Matters for Your Business</h2>
          <p className="text-muted-foreground leading-relaxed">
            Results are what matter most. Our proven methodologies have helped countless 
            businesses achieve their transformation goals. With Kekosi, you get a partner 
            who delivers on promises and drives real, measurable change.
          </p>
        </div>
      </section>

      <footer className="mt-16 border-t border-foreground/10 pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Ready to see proven results in your business?
          </p>
          <Button asChild>
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </footer>
    </article>
  );
}
