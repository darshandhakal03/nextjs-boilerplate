import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  landingFeatures,
  landingPrimaryCtas,
  landingSecondaryCtas,
  productPillars,
  siteConfig,
} from "@/config/site";

export const metadata: Metadata = {
  title: "Modern enterprise starter",
  description:
    "A reusable Next.js enterprise starter with polished UI foundations, secure auth, and production defaults.",
};

function sanitizeJsonLd(payload: unknown) {
  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    description: siteConfig.description,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    url: siteConfig.url,
  };

  return (
    <main id="main-content" className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLd) }}
      />

      <section className="rounded-2xl border bg-card p-6 shadow-sm sm:p-10">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="mb-3 inline-flex rounded-full border px-3 py-1 text-xs font-medium text-foreground/80">
              Enterprise starter kit
            </p>
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Build production-grade products faster with a reusable Next.js foundation.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-foreground/75 sm:text-lg">
              Opinionated architecture, modern auth and data patterns, and a polished UI system designed
              for teams that ship fast without sacrificing quality.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex flex-wrap gap-3">
          {landingPrimaryCtas.map((cta) => (
            <Button key={cta.href} asChild>
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          ))}
          {landingSecondaryCtas.map((cta) => (
            <Button key={cta.href} variant="secondary" asChild>
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {productPillars.map((pillar) => (
          <Card key={pillar.title}>
            <CardHeader>
              <CardTitle className="text-lg">{pillar.title}</CardTitle>
              <CardDescription>{pillar.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-semibold">What you get out of the box</h2>
        <CardContent className="mt-4 grid gap-3 sm:grid-cols-2">
          {landingFeatures.map((feature) => (
            <div
              key={feature}
              className="rounded-lg border bg-background px-4 py-3 text-sm text-foreground/80"
            >
              {feature}
            </div>
          ))}
        </CardContent>
      </section>
    </main>
  );
}
