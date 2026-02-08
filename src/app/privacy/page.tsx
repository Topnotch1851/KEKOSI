import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          How Kekosi collects, uses, and protects your personal information in accordance with privacy laws.
        </p>
      </header>

      <section className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Information We Collect</h2>
          <p className="text-muted-foreground leading-relaxed">
            We collect information you provide directly to us, such as when you fill out a contact form, 
            request a consultation, or communicate with us about our services.
          </p>
          <ul className="space-y-2 text-muted-foreground list-disc list-inside">
            <li>Name and contact information</li>
            <li>Business details and requirements</li>
            <li>Communication preferences</li>
            <li>Usage data and analytics information</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">How We Use Your Information</h2>
          <p className="text-muted-foreground leading-relaxed">
            We use the information we collect to provide, maintain, and improve our services, 
            communicate with you, and fulfill your requests for consulting services.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Information Sharing</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do not sell, trade, or otherwise transfer your personal information to third parties 
            without your consent, except as described in this policy or as required by law.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Data Security</h2>
          <p className="text-muted-foreground leading-relaxed">
            We implement appropriate technical and organizational measures to protect your personal 
            information against unauthorized access, alteration, disclosure, or destruction.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Your Rights</h2>
          <p className="text-muted-foreground leading-relaxed">
            You have the right to access, update, or delete your personal information. 
            Please contact us if you wish to exercise these rights.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have any questions about this Privacy Policy, please contact us through 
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
