import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function MarketInsightsPage() {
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
          Market Insights
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Data-driven perspective for modern scalability.
        </p>
      </header>

      <section className="space-y-8">
        <div className="rounded-lg border border-foreground/10 bg-muted/30 p-8">
          <h2 className="text-2xl font-semibold mb-4">How Kekosi Delivers This Value</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Our market insights are grounded in rigorous data analysis and deep industry 
            knowledge. We help you understand market dynamics, identify opportunities, 
            and make informed decisions that drive scalable growth.
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li>• Comprehensive market analysis</li>
            <li>• Competitive intelligence gathering</li>
            <li>• Trend identification and forecasting</li>
            <li>• Data-driven decision frameworks</li>
          </ul>
        </div>

        <div className="rounded-lg border border-foreground/10 bg-background p-8">
          <h2 className="text-2xl font-semibold mb-4">Why This Matters for Your Business</h2>
          <p className="text-muted-foreground leading-relaxed">
            In today's rapidly evolving markets, having the right insights at the right 
            time is crucial. Our data-driven approach ensures you're always ahead of 
            market trends and positioned for sustainable scalability.
          </p>
        </div>
      </section>

      <footer className="mt-16 border-t border-foreground/10 pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Ready to transform your business with market insights?
          </p>
          <Button asChild>
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </footer>
    </article>
  );
}
