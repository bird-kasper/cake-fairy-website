import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { MENU, MENU_PHOTOS, MENU_WA, wa } from "@/lib/data";
import { useLenis } from "@/lib/smooth";
import { useReveal } from "@/hooks/useReveal";
import { Heading } from "@/components/Heading";
import { cn } from "@/lib/utils";

export default function MenuPage() {
  const ref = useReveal<HTMLElement>();
  const lenis = useLenis();
  const [q, setQ] = useState("");
  const [active, setActive] = useState<number | null>(null);
  const cats = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return MENU;
    return MENU.map((c) => ({ ...c, items: c.items.filter((i) => (i.name + (i.desc ?? "")).toLowerCase().includes(s)) })).filter((c) => c.items.length);
  }, [q]);
  // Highlight the chip for the last category whose heading has passed under the sticky bar.
  useEffect(() => {
    const on = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[id^='cat-']"));
      let cur: number | null = null;
      for (const e of els) if (e.getBoundingClientRect().top <= 220) cur = Number(e.id.slice(4));
      setActive(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [cats]);
  useEffect(() => {
    if (active === null) return;
    const chip = document.querySelector<HTMLElement>("nav[aria-label='Menu categories'] [aria-current='true']");
    const bar = chip?.parentElement;
    if (chip && bar) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);
  return (
    <main ref={ref}>
      <section className="relative min-h-[88svh] overflow-hidden px-5 pb-20 pt-40 sm:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p data-reveal className="eyebrow mb-6">Freshly made · Beautifully served</p>
            <h1 data-lines className="font-display text-[clamp(3rem,8.5vw,7.5rem)] font-medium leading-[0.96] tracking-tight">
              <span className="split-line pb-[0.1em]"><span>Good food.</span></span>
              <span className="split-line pb-[0.1em]"><span className="font-normal  text-pink-soft">Fairy-tale moments.</span></span>
            </h1>
            <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed text-cream/75">Explore the Fairy Café menu — relaxed breakfasts, satisfying meals, sweet treats and refreshing drinks. Prices in US dollars.</p>
            <a data-reveal href={wa(MENU_WA, "Hi Cake Fairy, I'd like to order from the menu.")} target="_blank" rel="noreferrer" className="mt-9 inline-block rounded-full bg-pink px-8 py-4 font-ui text-[15px] font-semibold text-white hover:bg-pink/85">Order on WhatsApp ↗</a>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {MENU_PHOTOS.slice(0, 5).map((p, i) => (
              <img key={p} data-reveal data-delay={i * 0.08} src={p} alt="Fairy Café dish" className={cn("w-full rounded-3xl border border-white/10 object-cover", i === 0 ? "col-span-2 aspect-[4/3]" : "aspect-square")} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-ink px-5 py-16 sm:px-10">
        <div className="sticky top-[88px] z-30 mx-auto mb-12 max-w-7xl rounded-3xl border border-white/10 bg-ink-2 p-2 lg:rounded-full">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
            <div className="flex min-h-11 items-center gap-3 pl-4 lg:flex-1">
              <Search size={16} className="shrink-0 text-gold-soft" aria-hidden />
              <label className="sr-only" htmlFor="ms">Search the menu</label>
              <input id="ms" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the menu" className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-cream/65 lg:text-sm" />
            </div>
            <nav aria-label="Menu categories" className="flex gap-1 overflow-x-auto lg:max-w-[62%] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {MENU.map((c, i) => (
                <button key={c.name} onClick={() => lenis?.scrollTo(`#cat-${i}`, { offset: -170 })} aria-current={active === i ? "true" : undefined}
                  className={cn("min-h-11 shrink-0 rounded-full px-4 font-ui text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-gold-soft",
                    active === i ? "bg-gold-soft text-ink" : "text-cream/75 hover:bg-white/10 hover:text-gold-soft")}>{c.name}</button>
              ))}
            </nav>
          </div>
        </div>
        <div className="mx-auto max-w-5xl space-y-20">
          {cats.map((c) => {
            const idx = MENU.findIndex((m) => m.name === c.name);
            return (
              <section key={c.name} id={`cat-${idx}`} data-reveal>
                <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-gold-soft/30 pb-4">
                  <h2 className="font-display text-4xl font-medium sm:text-5xl">{c.name}</h2>
                  <span className="font-ui text-xs text-cream/65">{c.note ?? `${c.items.length} item${c.items.length > 1 ? "s" : ""}`}</span>
                </div>
                <ul>
                  {c.items.map((i) => (
                    <li key={i.name} className="group flex items-start justify-between gap-6 border-b border-white/[0.07] py-5">
                      <div>
                        <h3 className="font-display text-xl font-medium transition group-hover:text-gold-soft">{i.name}{i.popular && <span className="ml-3 rounded-full bg-pink/20 px-2.5 py-0.5 align-middle font-ui text-[10px] font-bold tracking-widest text-pink-soft">Popular</span>}</h3>
                        {i.desc && <p className="mt-1 max-w-xl text-sm leading-relaxed text-cream/65">{i.desc}</p>}
                      </div>
                      <p className="shrink-0 text-right font-display text-xl text-gold-soft">{i.price}{i.note && <span className="ml-1 font-ui text-xs text-cream/65">{i.note}</span>}</p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          {!cats.length && <p className="text-center text-cream/70">Nothing matches that search. Try a different word.</p>}
        </div>
      </section>

      <section className="bg-pink-soft px-5 py-24 text-center text-ink sm:px-10">
        <Heading light className="mx-auto max-w-3xl [&_h2]:text-center [&_p]:justify-center" lines={["Craving something lovely?"]} />
        <p data-reveal className="mx-auto mt-6 max-w-md text-ink/70">Message our team on WhatsApp to place your order. We'll help you with the details.</p>
        <a data-reveal href={wa(MENU_WA, "Hi Cake Fairy, I'd like to order from the menu.")} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 font-ui text-sm font-semibold text-cream hover:bg-pink">Order on WhatsApp ↗</a>
      </section>
    </main>
  );
}
