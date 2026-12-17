import { ArrowUpRight } from "lucide-react";
import { CLASSES, MAIN_WA, wa } from "@/lib/data";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";

export default function Classes() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="classes" ref={ref} className="relative bg-pink-soft px-5 py-28 text-ink sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading light eyebrow="Baking classes" lines={["Learn to bake the", <span key="e" className="text-pink">Cake Fairy way</span>]} />
            <p data-reveal className="mt-7 max-w-md leading-relaxed text-ink/70">Classes run throughout the year, from first-time bakers to those chasing a wedding-cake finish.</p>
            <a data-reveal href={wa(MAIN_WA, "Hi Cake Fairy, I'd like to register for a baking class.")} target="_blank" rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-ui text-sm font-semibold text-cream transition hover:bg-pink">Register on WhatsApp <ArrowUpRight size={16} /></a>
            <p data-reveal className="mt-5 text-sm text-ink/70">A $5.00 registration fee applies to all classes.</p>
          </div>
          <ul className="border-t border-ink/15">
            {CLASSES.map((c) => (
              <li key={c.n} data-reveal className="group flex items-center justify-between gap-6 border-b border-ink/15 py-9 transition-all hover:px-4 hover:bg-white/50">
                <div className="flex items-center gap-6 sm:gap-10">
                  <span className="font-ui text-sm font-semibold text-gold">{c.n}</span>
                  <h3 className="font-display text-2xl font-medium leading-tight sm:text-4xl">{c.title}</h3>
                </div>
                <span className="font-display text-3xl font-medium text-pink sm:text-5xl">{c.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
