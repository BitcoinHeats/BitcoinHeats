import { Ruler, Camera, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SectionHeading } from "./SectionHeading";

interface Need {
  icon: LucideIcon;
  title: string;
  body: string;
}

const NEEDS: Need[] = [
  {
    icon: Ruler,
    title: "Your Square Footage",
    body: "Connect with our team to explore your heating needs and learn how BitcoinHeats can deliver a custom, carbon-neutral solution powered by the Bitcoin network.",
  },
  {
    icon: Camera,
    title: "Heating Unit Photo",
    body: "We'll create a tailored system using solar-hydronic technology and set up your unit as a Bitcoin-enabled node—integrating seamlessly into your home, business, or community.",
  },
  {
    icon: MapPin,
    title: "Your Location",
    body: "Enjoy efficient, eco-friendly heating while earning Bitcoin. Monitor performance with AI-driven insights and become part of a growing decentralized energy network.",
  },
];

/** "What We Need to Get You Started" three-step section, reused on Home + How It Works. */
export function WhatWeNeed() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Onboarding"
          title="What We Need to Get You Started"
          description="Three quick details are all it takes to design your custom Bitcoin-powered heating system."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {NEEDS.map((need, i) => (
            <div
              key={need.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <span className="absolute right-5 top-5 font-display text-5xl font-bold text-primary/10 transition-colors group-hover:text-primary/20">
                {i + 1}
              </span>
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <need.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {need.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {need.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
