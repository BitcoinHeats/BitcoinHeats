import { Link } from "react-router-dom";
import { useSeoMeta } from "@unhead/react";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";

const LOGO_URL =
  "https://blossom.ditto.pub/d49fb348e68c9e933c227bd911f44f90b82069f3a9c0d0ea33f7e1dd71d82ec5.png";

const NotFound = () => {
  const location = useLocation();

  useSeoMeta({
    title: "404 - Page Not Found | BitcoinHeats",
    description: "The page you are looking for could not be found. Return to the home page to continue browsing.",
  });

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
        <div className="container relative flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <img
            src={LOGO_URL}
            alt="BitcoinHeats logo"
            width={64}
            height={64}
            className="size-16 rounded-2xl object-contain animate-float-slow"
          />
          <h1 className="mt-8 font-display text-7xl font-extrabold tracking-tight text-white sm:text-8xl">
            404
          </h1>
          <p className="mt-4 text-lg text-stone-300">
            Oops! This page ran out of heat.
          </p>
          <Button asChild className="mt-8 group" size="lg">
            <Link to="/">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Return to Home
            </Link>
          </Button>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-background" />
      </section>
    </SiteLayout>
  );
};

export default NotFound;
