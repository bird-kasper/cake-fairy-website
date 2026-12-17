import { cn } from "@/lib/utils";

/** Section heading whose lines mask-reveal. Pass each line as an array item. */
export function Heading({ lines, className, light }: { lines: (string | React.ReactNode)[]; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <h2 data-lines className={cn("font-display text-[clamp(2.4rem,6vw,5.2rem)] font-medium leading-[1.02] tracking-tight", light ? "text-ink" : "text-cream")}>
        {lines.map((l, i) => (<span key={i} className="split-line pb-[0.08em]"><span>{l}</span></span>))}
      </h2>
    </div>
  );
}
