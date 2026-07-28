import { Link } from "react-router-dom";
import { useSeoMeta } from "@unhead/react";
import {
  ArrowRight,
  Home,
  Building2,
  Wrench,
  Lightbulb,
  Bitcoin,
  Sun,
  Cpu,
  Network,
  BadgeCheck,
  Leaf,
  Coins,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatWeNeed } from "@/components/site/WhatWeNeed";
import { GetStartedCTA } from "@/components/site/GetStartedCTA";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SERVICES: Service[] = [
  {
    icon: Home,
    title: "Residential Heating Solutions",
    description: "Eco-friendly, Bitcoin-powered warmth tailored to your home.",
  },
  {
    icon: Building2,
    title: "Commercial Heating Solutions",
    description: "Scalable systems that cut operating costs for your business.",
  },
  {
    icon: Wrench,
    title: "Complete Installation Packages",
    description: "End-to-end design, install, and integration handled for you.",
  },
  {
    icon: Lightbulb,
    title: "Consulting Services",
    description: "Expert guidance to plan your carbon-neutral heating system.",
  },
];

interface Highlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

const HIGHLIGHTS: Highlight[] = [
  {
    icon: Bitcoin,
    title: "Bitcoin-First Economics",
    description:
      "Payments, credits, and energy accounting are incentivized to be transacted on the Bitcoin network, ensuring transparency and global accessibility.",
  },
  {
    icon: Sun,
    title: "Solar-Hydronic Synergy",
    description:
      "Combines renewable solar energy with ultra-efficient hydronic heating systems to minimize environmental impact.",
  },
  {
    icon: Cpu,
    title: "AI-Enhanced Hosting",
    description:
      "Provides 24/7 predictive maintenance, usage analytics, and performance optimization through decentralized cloud hosting.",
  },
  {
    icon: Network,
    title: "DePin Architecture",
    description:
      "Contributes to a decentralized grid of sustainable infrastructure, incentivizing node operators with Bitcoin rewards.",
  },
];

const HERO_BADGES = [
  "Residential & Commercial",
  "Serving the United States & Canada",
  "Pay with Bitcoin",
];

const Index = () => {
  useSeoMeta({
    title: "BitcoinHeats — Mine Bitcoin. Heat Your Home. Payoff Your Mortgage.",
    description:
      "We design affordable, high-efficiency heating systems that turn wasted energy into heat and Bitcoin. Residential & commercial carbon-neutral heating across the US & Canada.",
  });

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-primary/20 blur-3xl animate-pulse-glow" />
        <div className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-orange-600/15 blur-3xl animate-pulse-glow" />

        <div className="container relative py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-orange-100 backdrop-blur-sm">
              <Leaf className="size-3.5 text-primary" />
              Carbon-neutral heating, powered by Bitcoin
            </span>

            <h1 className="mt-7 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
              Mine Bitcoin.
              <br />
              <span className="shimmer-text">Heat Your Home.</span>
              <br />
              Payoff Your Mortgage.
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-stone-300 sm:text-xl">
              We design affordable, high-efficiency heating systems that turn
              wasted energy into heat and Bitcoin. Our sustainable solutions
              keep your home or business warm while harnessing the power of
              Bitcoin.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="group w-full sm:w-auto">
                <Link to="/get-started">
                  Get Started
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <Link to="/how-it-works">How It Works</Link>
              </Button>
            </div>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-stone-300">
              {HERO_BADGES.map((badge) => (
                <li key={badge} className="inline-flex items-center gap-2">
                  <BadgeCheck className="size-4 text-primary" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom fade into page background */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      </section>

      {/* Intro */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="The BitcoinHeats Difference"
            title="Turn digital energy into eco-friendly heat and passive Bitcoin."
            description="Our systems turn everyday computing into efficient heat for your home or business. While keeping your space warm, they also earn you Bitcoin—so you enjoy comfort and extra mining income at the same time."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-orange-500/10 text-primary transition-transform group-hover:scale-110">
                  <service.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Coins className="size-4" /> Pay with Crypto
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <BadgeCheck className="size-4" /> Free Estimates
            </span>
          </div>
        </div>
      </section>

      <WhatWeNeed />

      {/* Highlights */}
      <section className="bg-secondary/40 py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Our Highlights"
            title="Built on Bitcoin, powered by the sun"
            description="A modern stack of technologies working together to deliver sustainable heat and real financial returns."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {HIGHLIGHTS.map((highlight) => (
              <div
                key={highlight.title}
                className="group flex gap-5 rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-110">
                  <highlight.icon className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {highlight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GetStartedCTA />
    </SiteLayout>
  );
};

export default Index;
