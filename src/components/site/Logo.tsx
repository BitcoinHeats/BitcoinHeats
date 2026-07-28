import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

/** A compact inline logo mark + wordmark. Adapts color via currentColor tokens. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-orange-600 text-primary-foreground shadow-sm">
        <Flame className="size-5" strokeWidth={2.5} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
      </span>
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
