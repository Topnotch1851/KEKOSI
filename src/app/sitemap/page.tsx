import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SitemapPage() {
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
          Site Map
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Navigate through all pages and sections of the Kekosi website.
        </p>
      </header>

      <section className="space-y-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Main Pages</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Link 
              href="/" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div>
                <div className="font-medium">Home</div>
                <div className="text-sm text-muted-foreground">Main landing page</div>
              </div>
            </Link>
            
            <Link 
              href="/services" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div>
                <div className="font-medium">Services</div>
                <div className="text-sm text-muted-foreground">Our consulting services</div>
              </div>
            </Link>
            
            <Link 
              href="/about" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div>
                <div className="font-medium">About</div>
                <div className="text-sm text-muted-foreground">Learn about Kekosi</div>
              </div>
            </Link>
            
            <Link 
              href="/contact" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div>
                <div className="font-medium">Contact</div>
                <div className="text-sm text-muted-foreground">Get in touch with us</div>
              </div>
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Booking & Consultation</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Link 
              href="/book" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <div>
                <div className="font-medium">Book Consultation</div>
                <div className="text-sm text-muted-foreground">Schedule a consultation</div>
              </div>
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Legal & Policies</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Link 
              href="/cookies" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-muted"></div>
              <div>
                <div className="font-medium">Cookies Policy</div>
                <div className="text-sm text-muted-foreground">How we use cookies</div>
              </div>
            </Link>
            
            <Link 
              href="/terms" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-muted"></div>
              <div>
                <div className="font-medium">Terms & Conditions</div>
                <div className="text-sm text-muted-foreground">Service terms and conditions</div>
              </div>
            </Link>
            
            <Link 
              href="/privacy" 
              className="flex items-center gap-3 p-4 rounded-lg border border-foreground/10 hover:bg-muted transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-muted"></div>
              <div>
                <div className="font-medium">Privacy Policy</div>
                <div className="text-sm text-muted-foreground">Data protection policy</div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
