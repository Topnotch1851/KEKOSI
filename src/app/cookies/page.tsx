import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CookiesPage() {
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
          Cookies Policy
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          How Kekosi uses cookies and similar technologies to enhance your experience on our website.
        </p>
      </header>

      <section className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">What Are Cookies</h2>
          <p className="text-muted-foreground leading-relaxed">
            Cookies are small text files that are stored on your device when you visit our website. 
            They help us remember your preferences, understand how you use our site, and provide 
            you with a personalized experience.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">How We Use Cookies</h2>
          <ul className="space-y-2 text-muted-foreground list-disc list-inside">
            <li>Essential cookies: Required for basic website functionality</li>
            <li>Performance cookies: Help us understand how visitors interact with our site</li>
            <li>Functional cookies: Enable personalized features and remember your preferences</li>
            <li>Marketing cookies: Used to deliver relevant advertisements and content</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Managing Your Preferences</h2>
          <p className="text-muted-foreground leading-relaxed">
            You can control and/or delete cookies as you wish. You can delete all cookies that are 
            already on your computer and you can set most browsers to prevent them from being placed. 
            However, if you do this, you may have to manually adjust some preferences every time 
            you visit a site and some services and functionality may not work.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have any questions about our Cookies Policy, please contact us at 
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
