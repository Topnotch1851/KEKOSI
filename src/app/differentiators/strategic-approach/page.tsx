import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function StrategicApproachPage() {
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
          Strategic Approach
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Methodologies that fuse mission with actionable insight.
        </p>
      </header>

      <section className="space-y-8">
        <div className="rounded-lg border border-foreground/10 bg-muted/30 p-8">
          <h2 className="text-2xl font-semibold mb-4">How Kekosi Delivers This Value</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Our strategic methodology combines deep business understanding with practical 
            execution. We bridge the gap between vision and reality through structured 
            approaches that deliver sustainable results.
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li>• Mission-aligned strategic planning</li>
            <li>• Actionable insight development</li>
            <li>• Phased implementation strategies</li>
            <li>• Strategic milestone tracking</li>
          </ul>
        </div>

        <div className="rounded-lg border border-foreground/10 bg-background p-8">
          <h2 className="text-2xl font-semibold mb-4">Why This Matters for Your Business</h2>
          <p className="text-muted-foreground leading-relaxed">
            Strategy without execution is just planning. Our approach ensures that your 
            business mission translates into concrete actions and measurable outcomes. 
            We help you navigate complexity while staying focused on what matters most.
          </p>
        </div>
      </section>

      <footer className="mt-16 border-t border-foreground/10 pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Ready to transform your business with strategic approach?
          </p>
          <Button asChild>
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </footer>
    </article>
  );
}
