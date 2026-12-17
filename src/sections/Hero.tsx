import { useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/smooth";
import Magnetic from "@/components/Magnetic";
import { useLenis } from "@/lib/smooth";
import "@/components/Intro";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, paused: !window.__cfIntroDone });
      if (!window.__cfIntroDone) window.addEventListener("cf:intro-done", () => tl.play(), { once: true });
      tl.from(".h-line > span", { yPercent: 118, duration: 1.4, stagger: 0.14, delay: 0.15 })
        .from("[data-h]", { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, "-=0.8")
        .from(".h-card", { y: 60, opacity: 0, duration: 1.2, stagger: 0.15 }, "-=1.1")
        ;
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-hero className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-14 pt-36 sm:px-10 lg:pb-16">
      <div className="mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-[1.75fr_1fr]">
        <div className="h-title">
          <p data-h className="eyebrow mb-6 flex items-center gap-3"><span className="h-px w-10 bg-gold-soft/70" />Bulawayo &amp; Harare · Since 2016</p>
          <h1 className="font-display text-[clamp(2.7rem,6.6vw,6.3rem)] font-medium leading-[0.98] tracking-[-0.02em]">
            <span className="split-line h-line pb-[0.1em]"><span>Every cake</span></span>
            <span className="split-line h-line pb-[0.1em]"><span>has a <span className="text-pink-soft">story.</span></span></span>
            <span className="split-line h-line pb-[0.1em]"><span className="text-gold-soft">Let's bake yours.</span></span>
          </h1>
          <p data-h className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75">
            Celebrate life's sweetest moments with a cake made just for you. Design your own online, or talk to our team about weddings and custom creations.
          </p>
          <div data-h className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#order" onClick={(e) => { e.preventDefault(); lenis?.scrollTo("#order", { duration: 1.6 }); }}
                className="group inline-flex items-center gap-2 rounded-full bg-pink px-8 py-4 font-ui text-[15px] font-semibold text-white transition hover:bg-[#e06f9d]">
                Design your cake <ArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={18} />
              </a>
            </Magnetic>
            <a href="#cakes" onClick={(e) => { e.preventDefault(); lenis?.scrollTo("#cakes", { duration: 1.6 }); }}
              className="rounded-full border border-gold-soft/40 px-8 py-4 font-ui text-[15px] font-semibold text-gold-soft transition hover:bg-gold-soft/10">Explore our cakes</a>
          </div>
          <ul data-h className="mt-8 flex flex-wrap gap-x-7 gap-y-2 font-ui text-[13px] text-cream/70">
            {["Made to order", "Personalised designs", "Crafted with care"].map((t) => <li key={t} className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-pink" />{t}</li>)}
          </ul>
        </div>

        <div className="relative hidden h-[460px] lg:block">
          <figure className="h-card absolute right-0 top-0 w-[56%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
            <img src="assets/images/cakes/3d.webp" alt="3D sculpted cake by Cake Fairy" fetchPriority="high" decoding="async" className="aspect-[3/4] w-full object-cover" />
          </figure>
          <figure className="h-card absolute bottom-0 left-0 w-[50%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
            <img src="assets/images/cakes/customized.webp" alt="Customised celebration cake" className="aspect-square w-full object-cover" />
          </figure>
        </div>
      </div>
      <a href="#cakes" aria-label="Scroll" onClick={(e) => { e.preventDefault(); lenis?.scrollTo("#cakes", { duration: 1.6 }); }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-ui text-[11px] text-cream/65 md:flex">
        Scroll <ArrowDown size={14} className="animate-bounce" />
      </a>
    </section>
  );
}
