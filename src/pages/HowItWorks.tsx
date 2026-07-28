import { Link } from "react-router-dom";
import { useSeoMeta } from "@unhead/react";
import {
  PencilRuler,
  Wrench,
  Flame,
  Bitcoin,
  ArrowRight,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatWeNeed } from "@/components/site/WhatWeNeed";
import { GetStartedCTA } from "@/components/site/GetStartedCTA";

interface Step {
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    icon: PencilRuler,
    label: "Step One",
    title: "Receive a Bitcoin Heating System Design",
    description:
      "Our consulting team will create an optimized Bitcoin heating system tailored to your home, business, or community—optimizing both heating efficiency and Bitcoin rewards.",
  },
  {
    icon: Wrench,
    label: "Step Two",
    title: "Coordinate the Installation",
    description:
      "We'll coordinate the install of your system, integrating Bitcoin mining units seamlessly. Every component is configured to ensure maximum performance and reliability.",
  },
  {
    icon: Flame,
    label: "Step Three",
    title: "Experience Eco-Friendly Warmth",
    description:
      "The system provides consistent, carbon-neutral warmth while operating at peak efficiency. It's designed to keep your space comfortable without wasting energy.",
  },
  {
    icon: Bitcoin,
    label: "Step Four",
    title: "Earn Bitcoin Every Day",
    description:
      "While your system heats your space, it mines Bitcoin, generating income in real-time. This reduces your energy costs and turns heating into a smart, sustainable investment.",
  },
];

const HowItWorks = () => {
  useSeoMeta({
    title: "How It Works — BitcoinHeats",
    description:
      "From system design to installation to earning Bitcoin daily. See the four-step process behind BitcoinHeats' carbon-neutral, Bitcoin-powered heating systems.",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="How It Works"
        title="How it works"
        description="BitcoinHeats delivers smart, eco-friendly heating solutions that merge solar power, hydronic technology, and the Bitcoin network. Each system provides efficient, carbon-neutral warmth while earning Bitcoin and helping secure the network."
      />

      {/* Offset pitch */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-orange-500/5 to-transparent p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative flex size-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg animate-float-slow">
                <Zap className="size-10" strokeWidth={2.2} />
              </div>
              <div className="relative mt-6 grid grid-cols-3 gap-3">
                {["Solar", "Hydronic", "Bitcoin"].map((label) => (
                  <span
                    key={label}
                    className="rounded-xl border border-border bg-card/80 px-3 py-4 text-center text-sm font-semibold text-foreground backdrop-blur-sm"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                With our innovative systems, you can…
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
                Offset Your Heating Costs with Bitcoin Mining
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                As your home stays warm, the energy used by our integrated
                mining units works to secure the Bitcoin network—earning you
                Bitcoin in the process. This means your heating system isn't
                just keeping you comfortable—it's also generating a return,
                helping reduce your energy expenses while supporting a
                decentralized financial network. It's a smart, efficient way to
                turn your heating into an investment.
              </p>
              <Button asChild className="mt-7 group">
                <Link to="/get-started">
                  Skip the walkthrough
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-step process */}
      <section className="bg-secondary/40 py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="The Process"
            title="From design to daily Bitcoin rewards"
            description="A clear, four-step path to carbon-neutral heating that pays you back."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative">
                {/* Connector line (desktop) */}
                {i < STEPS.length - 1 && (
                  <div className="absolute left-[3.25rem] top-11 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-primary/50 to-transparent lg:block" />
                )}
                <div className="relative flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <step.icon className="size-5" />
                </div>
                <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {step.label}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhatWeNeed />
      <GetStartedCTA />
    </SiteLayout>
  );
};

export default HowItWorks;
