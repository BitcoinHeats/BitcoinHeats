import { useSeoMeta } from "@unhead/react";
import { Zap, Bitcoin, ShieldCheck, Globe2, ArrowUpRight } from "lucide-react";

import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { GetStartedCTA } from "@/components/site/GetStartedCTA";
import { Button } from "@/components/ui/button";
import { SUPPORT_URL } from "@/lib/nav";

const VALUES = [
  {
    icon: Globe2,
    title: "Strengthen the network",
    description:
      "Your involvement helps build smart, energy-efficient structures that make the Bitcoin ecosystem more robust and distributed.",
  },
  {
    icon: ShieldCheck,
    title: "Built for generations",
    description:
      "We're decentralizing Bitcoin mining for the long haul—creating durable infrastructure that lasts.",
  },
  {
    icon: Zap,
    title: "Real impact",
    description:
      "Whether you're a Bitcoin holder or simply believe in decentralized technology, your contribution drives tangible change.",
  },
];

const Support = () => {
  useSeoMeta({
    title: "Support — BitcoinHeats",
    description:
      "Support decentralized Bitcoin mining. Contribute with Bitcoin or Lightning to help build smart, energy-efficient structures that strengthen the Bitcoin network.",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Support"
        title="Support Decentralized Bitcoin Mining"
        description="Join us in strengthening and decentralizing the Bitcoin network for generations to come. By contributing, you help us build smart, energy-efficient structures that make the Bitcoin ecosystem more robust and distributed."
      />

      {/* Values */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <value.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution CTA */}
      <section className="pb-16 sm:pb-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-950 via-orange-900 to-stone-900 px-6 py-14 text-center shadow-xl sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -left-16 -top-20 size-64 rounded-full bg-primary/30 blur-3xl animate-pulse-glow" />
            <div className="pointer-events-none absolute -bottom-20 -right-10 size-72 rounded-full bg-orange-500/20 blur-3xl animate-pulse-glow" />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg animate-float-slow">
                <Bitcoin className="size-8" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Contribute with Bitcoin or Lightning
              </h2>
              <p className="mt-5 text-base leading-relaxed text-orange-100/80 sm:text-lg">
                We use Zaprite to securely accept contributions. Every amount
                helps us expand our reach and further our mission.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 group"
              >
                <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                  Support Today
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <GetStartedCTA
        title="Ready to heat with Bitcoin?"
        description="Get a free estimate and see how your home or business can earn while it warms."
      />
    </SiteLayout>
  );
};

export default Support;
