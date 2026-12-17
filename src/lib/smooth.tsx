import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Ctx = createContext<Lenis | null>(null);
export const useLenis = () => useContext(Ctx);

/** One Lenis instance, driven by GSAP’s ticker so ScrollTrigger and smooth scroll never drift apart. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const l = new Lenis({ lerp: reduce ? 1 : 0.085, smoothWheel: !reduce });
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);
    return () => { gsap.ticker.remove(tick); l.destroy(); };
  }, []);
  return <Ctx.Provider value={lenis}>{children}</Ctx.Provider>;
}

export { gsap, ScrollTrigger };
