import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { GALLERY, BRAND } from "@/lib/data";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";

export default function Gallery() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <section id="gallery" ref={ref} className="relative bg-ink-2/30 px-5 py-28 backdrop-blur-[1px] sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Our work" lines={["A taste of heaven,", <span key="e" className="text-pink-soft">in photos</span>]} />
          <a data-reveal href={BRAND.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-gold-soft/40 px-6 py-3 font-ui text-sm font-semibold text-gold-soft transition hover:bg-gold-soft/10">Follow @cakefairyzim ↗</a>
        </div>
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {GALLERY.map((g, i) => (
            <button key={g.sm} onClick={() => setOpen(g.full)} aria-label={`Open cake photo ${i + 1}`} className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft">
              <img src={g.sm} width={g.w} height={g.h} alt="Cake Fairy handcrafted cake" loading="lazy" decoding="async" className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              
            </button>
          ))}
        </div>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" onClick={() => setOpen(null)} className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-6 backdrop-blur-sm">
          <button aria-label="Close" className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/20" onClick={() => setOpen(null)}><X /></button>
          <img src={open} alt="Cake Fairy cake, enlarged" className="max-h-[88vh] max-w-full rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
      <div id="backdrop-end" className="absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}
