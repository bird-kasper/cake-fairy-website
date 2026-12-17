import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/smooth";
import { BAKES, MAIN_WA, wa } from "@/lib/data";
import { Heading } from "@/components/Heading";

/** Desktop: the section pins and the cards travel sideways as you scroll. Mobile: native stacked cards. */
export default function Bakes() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth + 120;
      const tween = gsap.to(t, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1 } });
    });
    mm.add("(max-width: 1023px)", () => {
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="cakes" ref={root} className="relative overflow-hidden bg-ink-2/35 backdrop-blur-[2px] lg:flex lg:min-h-screen lg:items-center">
      <div ref={track} className="flex flex-col gap-8 px-5 py-24 sm:px-10 lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:px-[6vw] lg:py-0">
        <div className="shrink-0 lg:w-[34vw]">
          <Heading eyebrow="What we bake" lines={["A perfect cake", "for every", <span key="e" className="text-pink-soft">occasion.</span>]} />
          <p className="mt-8 max-w-md leading-relaxed text-cream/70">
            Online, you can build one of our two signature cakes and see the price live. For wedding, themed or fully customised cakes, chat with your nearest branch and we'll design it together.
          </p>
          <p className="mt-6 hidden font-ui text-xs text-gold-soft lg:block">Keep scrolling →</p>
        </div>
        {BAKES.map((b, i) => (
          <article key={b.title} className="bake-card group relative shrink-0 overflow-hidden rounded-[2rem] border border-white/10 bg-black lg:h-[68vh] lg:w-[30vw]">
            <div className="relative h-[420px] overflow-hidden lg:h-full">
              <img src={b.img} alt={`${b.title} cake`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/30 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="font-ui text-xs text-gold-soft">0{i + 1}</span>
              <h3 className="font-display text-4xl font-medium">{b.title}</h3>
              <p className="mt-2 max-w-xs text-sm text-cream/75">{b.copy}</p>
              <a href={wa(MAIN_WA, `Hi Cake Fairy, ${b.msg}`)} target="_blank" rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-gold-soft/50 px-5 py-2.5 font-ui text-[13px] font-semibold text-gold-soft transition hover:bg-gold-soft hover:text-ink">
                Chat on WhatsApp <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
        <div className="hidden shrink-0 lg:block lg:w-[8vw]" />
      </div>
    </section>
  );
}
