import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Full-width gradient CTA banner reused across pages. */
export function GetStartedCTA({
  title = "The Future of Heating is Here",
  description = "Contact us for more information and a free estimate.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-950 via-orange-900 to-stone-900 px-6 py-14 text-center shadow-xl sm:px-12 sm:py-20">
          {/* Decorative glows */}
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-primary/30 blur-3xl animate-pulse-glow" />
          <div className="pointer-events-none absolute -bottom-28 -right-16 size-80 rounded-full bg-orange-500/20 blur-3xl animate-pulse-glow" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-orange-100/80 sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="group">
                <Link to="/get-started">
                  Get Started
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/how-it-works">See How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
