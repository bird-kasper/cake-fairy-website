import { useLayoutEffect, useRef } from "react";
import { Star, BadgeCheck } from "lucide-react";
import { gsap } from "@/lib/smooth";
import { REVIEWS, PULL_QUOTES } from "@/lib/data";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

type Review = (typeof REVIEWS)[number];

function Stars({ n, size = 16, animate = false }: { n: number; size?: number; animate?: boolean }) {
  return (
    <div className="flex gap-1 text-gold-soft" role="img" aria-label={`${n} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} data-star={animate ? "" : undefined} fill={i < n ? "currentColor" : "none"} strokeWidth={1.6} />
      ))}
    </div>
  );
}

/** Card with a gold spotlight that follows the cursor. */
function ReviewCard({ r, i, hidden }: { r: Review; i: number; hidden?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const long = r.text.length > 140;
  return (
    <figure ref={ref} aria-hidden={hidden || undefined}
      className={cn("group relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#241D19] p-7 transition-colors duration-300 hover:border-gold-soft/50",
        long ? "w-[88vw] sm:w-[520px]" : "w-[80vw] sm:w-[360px]")}>
      <span aria-hidden className={cn("pointer-events-none absolute -right-2 -top-6 font-display text-[9rem] leading-none", "text-white/[0.06]")}>“</span>
      <div className="relative">
        <Stars n={r.stars} />
        <blockquote className={cn("mt-5 font-display leading-snug text-cream/95", long ? "text-[1.2rem]" : "text-[1.5rem] italic")}>{r.text}</blockquote>
      </div>
      <figcaption className="relative mt-7 flex items-center gap-3.5 border-t border-white/10 pt-5">
        <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pink font-display text-lg font-medium text-white">{r.name[0]}</span>
        <span className="min-w-0">
          <span className="block truncate font-ui text-sm font-semibold">{r.name}</span>
          <span className="flex items-center gap-1.5 text-xs text-cream/65"><BadgeCheck size={13} className="text-gold-soft" />{r.meta}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Seamless GSAP loop. Direction flips per row; slows to a crawl on hover instead of snapping to a stop. */
function Row({ children, reverse = false, duration = 60, label }: { children: React.ReactNode; reverse?: boolean; duration?: number; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = track.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(el, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, ease: "none", duration, repeat: -1 });
    const slow = () => gsap.to(tween, { timeScale: 0.12, duration: 0.8, ease: "power2.out", overwrite: true });
    const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.8, ease: "power2.inOut", overwrite: true });
    const p = el.parentElement!;
    p.addEventListener("pointerenter", slow); p.addEventListener("pointerleave", fast);
    return () => { p.removeEventListener("pointerenter", slow); p.removeEventListener("pointerleave", fast); tween.kill(); };
  }, [reverse, duration]);
  return (
    <div role="group" aria-label={label} className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] overflow-hidden motion-reduce:overflow-x-auto">
      <div ref={track} className="flex w-max gap-5 will-change-transform">{children}</div>
    </div>
  );
}

export default function Reviews() {
  const ref = useReveal<HTMLElement>();
  const score = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const o = { v: 0 };
      gsap.to(o, { v: 4.5, duration: 2, ease: "power2.out", onUpdate: () => { if (score.current) score.current.textContent = o.v.toFixed(1); },
        scrollTrigger: { trigger: score.current, start: "top 88%", once: true } });
      gsap.from("[data-star]", { scale: 0, rotate: -60, opacity: 0, duration: 0.6, ease: "back.out(2.4)", stagger: 0.09,
        scrollTrigger: { trigger: score.current, start: "top 88%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, [ref]);

  const cards = [...REVIEWS].map((r, i) => ({ r, i }));
  const quotes = PULL_QUOTES;
  return (
    <section id="reviews" ref={ref} className="relative overflow-hidden bg-ink py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-16 grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Heading eyebrow="Reviews" lines={["Loved by", "Bulawayo", <span key="e" className="text-pink-soft">&amp; Harare</span>]} />
          <div data-reveal className="relative rounded-[2rem] border border-gold-soft/25 bg-[#241D19] p-8">
            <div className="flex items-end gap-5">
              <p className="font-display text-[5.5rem] font-medium leading-[0.85] text-gold-soft"><span ref={score}>0.0</span></p>
              <div className="pb-1.5">
                <Stars n={4} size={22} animate />
                <p className="mt-2 font-ui text-xs text-cream/70">out of 5 · Google reviews</p>
              </div>
            </div>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-cream/65">Real words from real customers who ordered, collected and celebrated with a Cake Fairy cake.</p>
          </div>
        </div>
      </div>

      <div className="relative space-y-5">
        <Row label="Customer reviews" duration={70}>
          {[0, 1].map((copy) => cards.map(({ r, i }) => <ReviewCard key={`${copy}-${r.name}`} r={r} i={i} hidden={copy === 1} />))}
        </Row>
        <Row label="Highlights from reviews" reverse duration={50}>
          {[0, 1].map((copy) => quotes.map((q, i) => (
            <span key={`${copy}-${q}`} aria-hidden={copy === 1 || undefined}
              className="flex shrink-0 items-center gap-4 rounded-full border border-white/10 bg-white/[0.04] px-7 py-4 font-display text-2xl  text-cream/85 transition hover:border-pink/60 hover:text-pink-soft">
              <Star size={16} className={i % 2 ? "text-pink" : "text-gold-soft"} fill="currentColor" />“{q}”
            </span>
          )))}
        </Row>
      </div>

      <div className="relative mx-auto mt-12 max-w-7xl px-5 sm:px-10">
        <a data-reveal href="https://www.google.com/maps/search/?api=1&query=Cake+Fairy+Bulawayo" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-gold-soft/40 px-7 py-3.5 font-ui text-sm font-semibold text-gold-soft transition hover:bg-gold-soft hover:text-ink">Read more reviews on Google ↗</a>
      </div>
    </section>
  );
}
