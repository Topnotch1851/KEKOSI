import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Button variant="ghost" asChild className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </Button>

      <header className="mb-12 space-y-4">
        <h1 className="text-4xl tracking-tighter font-normal md:text-5xl">
          Terms & Conditions
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          The terms and conditions governing your use of Kekosi's consulting services and website.
        </p>
      </header>

      <section className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Acceptance of Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing and using Kekosi's website and services, you accept and agree to be bound 
            by the terms and provision of this agreement.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Services Description</h2>
          <p className="text-muted-foreground leading-relaxed">
            Kekosi provides strategic business consulting, financial guidance, and operational 
            optimization services to help enterprises achieve sustainable growth and transformation.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Client Responsibilities</h2>
          <ul className="space-y-2 text-muted-foreground list-disc list-inside">
            <li>Provide accurate and complete information for consultation</li>
            <li>Cooperate fully with our consultants during engagement</li>
            <li>Make timely payments as agreed in service contracts</li>
            <li>Implement recommended strategies where appropriate</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Payment Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            Payment terms are specified in individual service agreements. All fees are payable 
            in accordance with the agreed schedule. Late payments may incur additional charges.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Confidentiality</h2>
          <p className="text-muted-foreground leading-relaxed">
            Both parties agree to maintain confidentiality of all proprietary information shared 
            during the course of business relationships.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            Kekosi shall not be liable for any indirect, incidental, or consequential damages 
            arising from the use of our services or website.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Contact Information</h2>
          <p className="text-muted-foreground leading-relaxed">
            For questions about these Terms & Conditions, please contact us through 
            <Link href="/contact" className="text-primary hover:underline ml-1">
              our contact page
            </Link>.
          </p>
        </div>
      </section>

      <footer className="mt-16 border-t border-foreground/10 pt-8">
        <p className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </footer>
    </div>
  );
}
