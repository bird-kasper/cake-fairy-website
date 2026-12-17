import { useLayoutEffect, useRef } from "react";
import { Star } from "lucide-react";
import { gsap } from "@/lib/smooth";
import { REVIEWS } from "@/lib/data";
import TestimonialMarquee from "@/components/ui/marquee-01";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";

function Stars({ n, size = 16, animate = false }: { n: number; size?: number; animate?: boolean }) {
  return (
    <div className="flex gap-1 text-gold-soft" role="img" aria-label={`${n} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} data-star={animate ? "" : undefined} fill={i < n ? "currentColor" : "none"} strokeWidth={1.6} />
      ))}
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

  return (
    <section id="reviews" ref={ref} className="relative overflow-hidden bg-ink py-28">
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="mb-16 grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Heading lines={["Loved by", "Bulawayo", "& Harare"]} />
          <div data-reveal className="relative rounded-[2rem] border border-gold-soft/25 bg-card p-8">
            <div className="flex items-end gap-5">
              <p className="font-display text-[5.5rem] font-medium leading-[0.85] text-gold-soft"><span ref={score}>0.0</span></p>
              <div className="pb-1.5">
                <Stars n={4} size={22} animate />
                <p className="mt-2 font-ui text-xs text-cream/70">out of 5 on Google</p>
              </div>
            </div>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-cream/65">Real words from real customers who ordered, collected and celebrated with a Cake Fairy cake.</p>
          </div>
        </div>
      </div>

      <TestimonialMarquee reviews={REVIEWS} />

      <div className="relative mx-auto mt-12 max-w-[1360px] px-5 sm:px-10">
        <a data-reveal href="https://www.google.com/maps/search/?api=1&query=Cake+Fairy+Bulawayo" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-gold-soft/40 px-7 py-3.5 font-ui text-sm font-semibold text-gold-soft transition hover:bg-gold-soft hover:text-ink">Read more reviews on Google</a>
      </div>
    </section>
  );
}
