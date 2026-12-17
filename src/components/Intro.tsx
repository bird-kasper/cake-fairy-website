import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, useLenis } from "@/lib/smooth";
import { bgReady, firstReady } from "@/lib/preload";
import { NAME_CAKE, NAME_FAIRY, NAME_VIEWBOX } from "@/lib/name-path";

const PINK = "var(--color-logo-pink)"; // sampled from the logo
const GREY = "var(--color-logo-grey)";
const GOLD = "var(--color-gold)";

declare global { interface Window { __cfIntroDone?: boolean } }
export const introWanted = () =>
  typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !window.location.hash;

function finishFlag() { window.__cfIntroDone = true; window.dispatchEvent(new Event("cf:intro-done")); }

/**
 * Opening sequence on a white gallery wall: the logo slams onto it, the name is hand-drawn beside it,
 * then the wall parts down the middle (logo and name split with it) to reveal the hero.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const lenis = useLenis();
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const lensRef = useRef(lenis); lensRef.current = lenis;

  useEffect(() => { lenis?.stop(); }, [lenis]);

  useLayoutEffect(() => {
    const el = root.current!;
    document.documentElement.style.overflow = "hidden";
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const isRow = window.innerWidth >= 640;

    const logo = q<HTMLElement>("[data-logo]");
    const nameWrap = q<HTMLElement>("[data-name]");
    const content = q<HTMLElement>("[data-content]");
    const ring = q<HTMLElement>("[data-ring]");
    const burst = q<HTMLElement>("[data-burst]");
    const pen = q<SVGCircleElement>("[data-pen]");
    const paths = [q<SVGPathElement>("[data-cake]"), q<SVGPathElement>("[data-fairy]")];
    const tag = q<HTMLElement>("[data-tag]");
    const wallL = q<HTMLElement>("[data-wall-l]");
    const wallR = q<HTMLElement>("[data-wall-r]");

    paths.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l}`; p.style.strokeDashoffset = `${l}`; p.style.fillOpacity = "0"; });

    // The logo starts dead-centre, then slides over as the name appears.
    const shift = isRow ? (nameWrap.offsetWidth + 32) / 2 : (nameWrap.offsetHeight + 24) / 2;
    const axis = isRow ? "x" : "y";
    gsap.set(logo, { [axis]: shift, opacity: 0, scale: 3.4, rotate: -10, filter: "blur(14px)", transformOrigin: "50% 50%" });
    gsap.set([nameWrap, tag], { opacity: 0 });

    const sparkle = () => {
      burst.innerHTML = "";
      for (let i = 0; i < 16; i++) {
        const s = document.createElement("span");
        s.textContent = i % 3 ? "✦" : "✧";
        s.style.cssText = `position:absolute;left:0;top:0;font-size:${10 + Math.random() * 14}px;color:${i % 2 ? PINK : GOLD};line-height:1`;
        burst.appendChild(s);
        const a = (i / 16) * Math.PI * 2 + Math.random() * 0.4, d = 110 + Math.random() * 220;
        gsap.fromTo(s, { x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }, { x: Math.cos(a) * d, y: Math.sin(a) * d, scale: 1, rotate: Math.random() * 180 - 90, opacity: 0, duration: 0.9 + Math.random() * 0.5, ease: "power3.out" });
      }
    };
    // The whole wall takes the hit.
    const shake = (amt: number) => gsap.fromTo(el, { x: 0, y: 0 }, { keyframes: [{ x: amt, y: -amt * 0.6 }, { x: -amt * 0.8, y: amt * 0.5 }, { x: amt * 0.5, y: -amt * 0.3 }, { x: 0, y: 0 }], duration: 0.32, ease: "power2.out" });

    const draw = (path: SVGPathElement, dur: number) => {
      const len = path.getTotalLength(); const o = { p: 0 };
      return gsap.timeline()
        .to(o, { p: 1, duration: dur, ease: "power1.inOut", onUpdate: () => {
          path.style.strokeDashoffset = `${len * (1 - o.p)}`;
          const pt = path.getPointAtLength(len * o.p); pen.setAttribute("cx", String(pt.x)); pen.setAttribute("cy", String(pt.y));
        } })
        .to(path, { fillOpacity: 1, duration: 0.5, ease: "power1.out" }, ">-0.15");
    };

    // Freeze the finished lockup into two halves, one riding on each side of the wall.
    const splitLockup = () => {
      const W = el.clientWidth;
      [[wallL, 0], [wallR, -(W / 2 - 1)]].forEach(([wall, left]) => {
        const holder = document.createElement("div");
        holder.style.cssText = `position:absolute;top:0;height:100%;width:${W}px;left:${left}px;pointer-events:none`;
        const clone = content.cloneNode(true) as HTMLElement;
        clone.removeAttribute("data-content");
        holder.appendChild(clone);
        (wall as HTMLElement).querySelector("[data-clip]")!.appendChild(holder);
      });
      content.style.visibility = "hidden";
      ring.style.display = "none";
    };

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tlRef.current = tl;

    // 1 — the slap
    tl.to(logo, { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)", duration: 0.55, ease: "power4.in" }, 0.25)
      .add(() => { shake(16); sparkle(); }, ">")
      .fromTo(ring, { scale: 0.2, opacity: 0.9 }, { scale: 3.4, opacity: 0, duration: 0.9, ease: "power2.out" }, "<")
      .fromTo(logo, { scaleX: 1.07, scaleY: 0.93 }, { scaleX: 1, scaleY: 1, duration: 0.7, ease: "elastic.out(1,0.35)" }, "<")
      // 2 — slide aside, write the name
      .to(logo, { [axis]: 0, duration: 0.8, ease: "power3.inOut" }, "+=0.15")
      .set([nameWrap, tag], { opacity: 1 }, "<0.25")
      .to(pen, { opacity: 1, duration: 0.2 }, "<")
      .add(draw(paths[0], 0.95), "<0.1")
      .add(draw(paths[1], 1.15), ">-0.35")
      .to(pen, { opacity: 0, duration: 0.3 }, ">-0.2")
      .from(tag, { y: 14, opacity: 0, duration: 0.7 }, "<")
      // 3 — the wall parts down the middle, once the backdrop (and, up to 3s more, the first-screen photos) are ready
      .add(() => {
        tl.pause();
        bgReady
          .then(() => Promise.race([firstReady, new Promise((r) => setTimeout(r, 3000))]))
          .then(() => tl.resume());
      }, "+=0.5")
      .add(splitLockup)
      .to(wallL, { xPercent: -100, duration: 1.7, ease: "expo.inOut" }, ">0.05")
      .to(wallR, { xPercent: 100, duration: 1.7, ease: "expo.inOut" }, "<")
      .fromTo("[data-hero]", { scale: 1.08 }, { scale: 1, duration: 1.9, ease: "power3.out" }, "<0.1")
      .add(finishFlag, "<0.55")
      .add(() => cleanup(), ">0.1");

    function cleanup() {
      document.documentElement.style.overflow = "";
      lensRef.current?.start();
      ScrollTrigger.refresh();
      onDone();
    }
    (tl as unknown as { _cleanup: () => void })._cleanup = () => { finishFlag(); gsap.set("[data-hero]", { clearProps: "transform" }); cleanup(); };
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, [onDone]);

  const skip = () => { const t = tlRef.current as unknown as { _cleanup?: () => void; kill: () => void } | null; t?.kill(); t?._cleanup?.(); };

  // Plaster: one continuous off-white with a baseboard. No shadow, edge or gradient across the middle, so the
  // division is invisible until the wall starts to open. The right half overlaps by 1px to hide any hairline.
  const wall = { background: "linear-gradient(180deg,var(--color-wall-top) 0%,var(--color-wall-lit) 14%,var(--color-wall) 80%,var(--color-wall-low) 100%)" };

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden" role="dialog" aria-label="Welcome to Cake Fairy">
      <div data-wall-l className="absolute inset-y-0 left-0 w-1/2" style={wall}>
        <div data-clip className="absolute inset-0 overflow-hidden"><div className="absolute inset-x-0 bottom-0 h-[9%] border-t border-ink/10 bg-baseboard" /></div>
      </div>
      <div data-wall-r className="absolute inset-y-0 right-0 w-[calc(50%+1px)]" style={wall}>
        <div data-clip className="absolute inset-0 overflow-hidden"><div className="absolute inset-x-0 bottom-0 h-[9%] border-t border-ink/10 bg-baseboard" /></div>
      </div>

      <div data-content className="absolute inset-x-0 top-[44%] flex -translate-y-1/2 flex-col items-center justify-center gap-6 px-6 sm:flex-row sm:gap-8">
        <div className="relative">
          <span data-ring className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] opacity-0" style={{ borderColor: PINK }} />
          <img data-logo src="assets/images/intro-logo.webp" alt="Cake Fairy logo" width={1293} height={1217} className="relative block w-[clamp(128px,24vw,290px)] opacity-0" fetchPriority="high" />
          <div data-burst className="pointer-events-none absolute left-1/2 top-1/2" />
        </div>
        <div className="flex flex-col items-center sm:items-start">
          <div data-name className="w-[clamp(170px,31vw,400px)]">
            <svg viewBox={NAME_VIEWBOX} className="block h-auto w-full overflow-visible" role="img" aria-label="Cake Fairy">
              <path data-cake d={NAME_CAKE} fill={GREY} stroke={GREY} strokeWidth="1.6" strokeLinejoin="round" />
              <path data-fairy d={NAME_FAIRY} fill={PINK} stroke={PINK} strokeWidth="1.6" strokeLinejoin="round" />
              <circle data-pen r="3.4" fill={GOLD} opacity="0" />
            </svg>
          </div>
          <p data-tag className="mt-3 font-ui text-sm font-medium text-ink/70">A taste of heaven</p>
        </div>
      </div>

      <button onClick={skip} className="absolute bottom-6 right-6 z-10 min-h-11 rounded-full border border-ink/20 bg-white px-5 font-ui text-sm font-medium text-ink/80 transition-colors hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink">Skip intro</button>
    </div>
  );
}
