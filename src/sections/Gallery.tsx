import { useEffect, useLayoutEffect, useState } from "react";
import { gsap } from "@/lib/smooth";
import { X } from "lucide-react";
import { GALLERY, BRAND } from "@/lib/data";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";

/* A repeating run of six frames: arches, an oval, squares and wide windows, set on a 12-column grid.
   Frames are cropped to fit; the photo inside drifts slightly as you scroll. */
const FRAMES = [
  "col-span-1 aspect-[4/5] rounded-t-[999px] rounded-b-2xl md:col-span-5",
  "col-span-1 aspect-square rounded-2xl mt-10 md:col-span-4 md:mt-20",
  "col-span-1 aspect-[3/4] rounded-[999px] md:col-span-3 md:mt-4",
  "col-span-1 aspect-[3/4] rounded-2xl mt-10 md:col-span-3 md:mt-0",
  "col-span-1 aspect-[5/4] rounded-2xl md:col-span-5 md:mt-14",
  "col-span-1 aspect-[4/5] rounded-t-[999px] rounded-b-2xl mt-10 md:col-span-4 md:mt-4",
];

export default function Gallery() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open]);

  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-drift]", el).forEach((n) => {
        gsap.fromTo(n, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: n.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="gallery" ref={ref} className="relative bg-ink-2/30 px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Heading lines={["A taste of heaven,", "in photos"]} />
          <a data-reveal href={BRAND.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-gold-soft/40 px-6 font-ui text-sm font-semibold text-gold-soft transition hover:bg-gold-soft/10">Follow @cakefairyzim</a>
        </div>
        <div className="grid grid-cols-2 items-start gap-x-4 gap-y-4 md:grid-cols-12 md:gap-x-6 md:gap-y-10">
          {GALLERY.map((g, i) => (
            <button key={g.sm} onClick={() => setOpen(g.full)} aria-label={`Open cake photo ${i + 1}`} className={`group relative block w-full overflow-hidden border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft ${FRAMES[i % 6]}`}>
              <div data-drift className="absolute -inset-y-[9%] inset-x-0">
                <img src={g.sm} width={g.w} height={g.h} alt="Cake Fairy handcrafted cake" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              </div>
            </button>
          ))}
        </div>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" onClick={() => setOpen(null)} className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-6">
          <button aria-label="Close" className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/20" onClick={() => setOpen(null)}><X /></button>
          <img src={open} alt="Cake Fairy cake, enlarged" className="max-h-[88vh] max-w-full rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
      <div id="backdrop-end" className="absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}
