import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/nav";
import { Logo } from "./Logo";

const LOGO_URL =
  "https://blossom.ditto.pub/d49fb348e68c9e933c227bd911f44f90b82069f3a9c0d0ea33f7e1dd71d82ec5.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              BitcoinHeats redefines eco-conscious heating by merging physical
              infrastructure with blockchain innovation—offering a scalable path
              to net-zero thermal energy while participating in the Bitcoin
              economy.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground/80">
              <MapPin className="size-4 text-primary" />
              Serving the United States &amp; Canada
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/get-started"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Social + badges */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>
            <ul className="mt-4 space-y-3">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="https://shakespeare.diy/clone?url=https%3A%2F%2Fgithub.com%2FBitcoinHeats%2FBitcoinHeats.git"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block"
            >
              <img
                src="https://shakespeare.diy/badge.svg"
                alt="Edit with Shakespeare"
                className="h-auto"
              />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-1.5">
            <img
              src={LOGO_URL}
              alt=""
              width={16}
              height={16}
              className="size-4 rounded-sm object-contain"
              aria-hidden="true"
            />
            &copy; {new Date().getFullYear()} BitcoinHeats. All rights reserved.
          </p>
          <p>
            Vibed with{" "}
            <a
              href="https://shakespeare.diy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground transition-colors hover:text-primary"
            >
              Shakespeare
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
