import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/smooth";

/** Fade/slide children marked [data-reveal] in as the container scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-lines]", el).forEach((n) => {
        const lines = n.querySelectorAll(".split-line > span");
        gsap.from(lines, { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.12,
          scrollTrigger: { trigger: n, start: "top 85%", once: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return ref;
}
