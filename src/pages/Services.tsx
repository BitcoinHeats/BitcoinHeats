import { Link } from "react-router-dom";
import { useSeoMeta } from "@unhead/react";
import { Check, Home, Building2, ArrowRight, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatWeNeed } from "@/components/site/WhatWeNeed";
import { GetStartedCTA } from "@/components/site/GetStartedCTA";

interface Package {
  icon: LucideIcon;
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
}

const PACKAGES: Package[] = [
  {
    icon: Home,
    name: "Residential System Design",
    price: "$1,200",
    description:
      "For existing homes, we retrofit and optimize your current heating setup with our Bitcoin-powered system—giving you greater efficiency, lower costs, and Bitcoin rewards without replacing your entire system.",
    features: [
      "Retrofit of existing heating setup",
      "Bitcoin-powered optimization",
      "Greater efficiency & lower costs",
      "Bitcoin mining rewards",
    ],
  },
  {
    icon: Building2,
    name: "Commercial System Design",
    price: "$2,000",
    description:
      "For commercial buildings, we design and install scalable Bitcoin-powered heating systems that maximize efficiency, reduce operating costs, and generate Bitcoin rewards for your business.",
    features: [
      "Scalable system design & install",
      "Maximized energy efficiency",
      "Reduced operating costs",
      "Bitcoin rewards for your business",
    ],
    featured: true,
  },
];

const Services = () => {
  useSeoMeta({
    title: "Services & Pricing — BitcoinHeats",
    description:
      "Making the switch to Bitcoin heat is affordable and easy. Residential system design starting at $1,200 and commercial system design starting at $2,000.",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services & Pricing"
        title="Making the switch to Bitcoin heat is affordable & easy."
        description="Whether you're a homeowner, business, or community developer, we simplify the transition to carbon-neutral heating—from system design and installation to seamless integration with the Bitcoin network."
      />

      {/* Maximize pitch */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Sparkles className="size-3.5" />
              Our team designs custom systems to…
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
              Maximize Heat and Bitcoin Rewards
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              BitcoinHeats.com is a decentralized Heating-as-a-Service (HaaS)
              consulting service that operates within the DePin
              (Decentralized Physical Infrastructure Network) framework,
              powered exclusively by Bitcoin.
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="pb-16 sm:pb-24">
        <div className="container">
          <SectionHeading
            eyebrow="Packages We Offer"
            title="Choose the system that fits your space"
            description="Transparent starting prices with custom design tailored to your needs."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative flex flex-col rounded-3xl border p-8 shadow-sm transition-all hover:shadow-lg sm:p-10 ${
                  pkg.featured
                    ? "border-primary/50 bg-gradient-to-b from-primary/[0.07] to-card ring-1 ring-primary/30"
                    : "border-border bg-card"
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-8 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
                    <Sparkles className="size-3.5" /> Most scalable
                  </span>
                )}

                <div className="flex items-center gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                    <pkg.icon className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {pkg.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      Starting at{" "}
                      <span className="font-display text-lg font-bold text-primary">
                        {pkg.price}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-foreground/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild className="mt-8 w-full group" size="lg">
                  <Link to="/get-started">
                    Get Started
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Prices reflect starting points for system design. Final quotes are
            tailored to your square footage and installation needs.
          </p>
        </div>
      </section>

      <WhatWeNeed />
      <GetStartedCTA />
    </SiteLayout>
  );
};

export default Services;
