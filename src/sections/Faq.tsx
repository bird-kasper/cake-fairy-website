import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ } from "@/lib/data";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

export default function Faq() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" ref={ref} className="relative bg-ink px-5 py-28 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Heading eyebrow="Good to know" lines={["Frequently", "asked", <span key="e" className="text-pink-soft">questions</span>]} />
        <div>
          {FAQ.map((f, i) => (
            <div key={f.q} data-reveal className="border-b border-white/10">
              <h3>
                <button id={`faq-b-${i}`} aria-expanded={open === i} aria-controls={`faq-p-${i}`} onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl sm:text-2xl">
                  {f.q}<Plus className={cn("shrink-0 text-gold-soft transition-transform duration-500", open === i && "rotate-[135deg]")} />
                </button>
              </h3>
              <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className={cn("grid transition-[grid-template-rows] duration-500", open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="overflow-hidden"><p className="max-w-2xl pb-7 leading-relaxed text-cream/70">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
