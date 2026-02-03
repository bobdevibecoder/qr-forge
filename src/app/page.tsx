import { Navbar } from "@/components/ui/navbar";
import { HeroConverter } from "@/components/landing/hero-converter";
import { APP_NAME } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, Zap, Shield, QrCode, Palette, Download } from "lucide-react";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 px-4">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Zap className="h-3.5 w-3.5" /> Free to use &mdash; no signup required
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Generate <span className="text-primary">QR Codes</span> Instantly
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-12">
            Create custom QR codes from URLs, text, emails, WiFi credentials, and more. Download as SVG or PNG. Free for 10 codes/day.
          </p>

          {/* Live converter demo */}
          <HeroConverter />
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold mb-12">
            Why {APP_NAME}?
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: QrCode,
                title: "Multiple Formats",
                desc: "Generate QR codes for URLs, plain text, email addresses, phone numbers, WiFi networks, and vCard contacts.",
              },
              {
                icon: Palette,
                title: "Custom Styling",
                desc: "Customize colors, add logos, and choose from multiple error correction levels. Make your QR codes match your brand.",
              },
              {
                icon: Download,
                title: "Export Options",
                desc: "Download as SVG for print or PNG for digital use. High-resolution output suitable for any application.",
              },
              {
                icon: Shield,
                title: "Privacy First",
                desc: "All QR generation happens in your browser. Your data never leaves your device unless you choose to save it.",
              },
            ].map((feature) => (
              <div key={feature.title} className="rounded-xl border border-border bg-card p-6">
                <feature.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-20 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Need More?</h2>
          <p className="text-muted-foreground mb-8">
            Upgrade to Pro for unlimited conversions, 50MB file support, and full API access
            at just $19/month.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
            >
              View Pricing <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sign-up"
              className="rounded-lg border border-border px-6 py-3 text-sm font-medium hover:bg-muted transition-colors"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between text-sm text-muted-foreground">
          <span>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/sign-in" className="hover:text-foreground transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
