import { cn } from "@/lib/utils";

/** Original BitcoinHeats logo icon, hosted on Blossom. */
const LOGO_URL =
  "https://blossom.ditto.pub/d49fb348e68c9e933c227bd911f44f90b82069f3a9c0d0ea33f7e1dd71d82ec5.png";

/** Compact inline logo: the official BitcoinHeats icon + wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src={LOGO_URL}
        alt="BitcoinHeats logo"
        width={36}
        height={36}
        className="size-9 shrink-0 rounded-lg object-contain"
        loading="eager"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-foreground">
          Bitcoin<span className="text-primary">Heats</span>
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Heat &middot; Mine &middot; Earn
        </span>
      </span>
    </span>
  );
}
