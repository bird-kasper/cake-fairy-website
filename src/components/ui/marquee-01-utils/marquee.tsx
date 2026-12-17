import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  vertical?: boolean;
  /** How many copies of the children sit in the track. Copies after the first are hidden from assistive tech. */
  repeat?: number;
}

export function Marquee({ className, reverse = false, pauseOnHover = false, vertical = false, repeat = 4, children, ...props }: MarqueeProps) {
  return (
    <div {...props} className={cn("group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)] motion-reduce:overflow-x-auto", vertical ? "flex-col" : "flex-row", className)}>
      {Array.from({ length: repeat }).map((_, i) => (
        <div key={i} aria-hidden={i > 0 || undefined}
          className={cn("flex shrink-0 justify-around [gap:var(--gap)] motion-reduce:animate-none", i > 0 && "motion-reduce:hidden",
            vertical ? "animate-marquee-vertical flex-col" : "animate-marquee flex-row",
            pauseOnHover && "group-hover:[animation-play-state:paused]", reverse && "[animation-direction:reverse]")}>
          {children}
        </div>
      ))}
    </div>
  );
}
