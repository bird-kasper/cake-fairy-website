import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/smooth";
import { BACKDROP_IMAGE } from "@/lib/data";

/**
 * Fixed, full-bleed photo that drifts and slowly zooms while you scroll from the hero to the end of the
 * gallery (#backdrop-end), then fades out into the solid sections. A neutral scrim keeps text readable.
 */
export default function Backdrop() {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const end = document.getElementById("backdrop-end");
      if (!end) return;
      gsap.fromTo(img.current, { yPercent: -3, scale: 1.02 }, {
        yPercent: 3, scale: 1.1, ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", endTrigger: end, end: "bottom bottom", scrub: 0.6 },
      });
      gsap.to(wrap.current, {
        opacity: 0, ease: "none",
        scrollTrigger: { trigger: end, start: "bottom 90%", end: "bottom 35%", scrub: true },
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <div ref={wrap} className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-2" aria-hidden>
      <img ref={img} src={BACKDROP_IMAGE} alt="" fetchPriority="high" decoding="async" className="h-full w-full object-cover will-change-transform" />
      <div className="absolute inset-0 bg-ink-2/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-2/75 via-ink-2/25 to-transparent" />
    </div>
  );
}
