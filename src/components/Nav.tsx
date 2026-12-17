import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLenis } from "@/lib/smooth";
import { cn } from "@/lib/utils";

const HOME_LINKS = [["Cakes", "#cakes"], ["Order", "#order"], ["Gallery", "#gallery"], ["Reviews", "#reviews"], ["Classes", "#classes"], ["FAQ", "#faq"], ["Visit", "#contact"]] as const;
// On the café menu the nav is a short, stable set: back home, the cake pages, and the menu marked as current.
const MENU_LINKS = [["Home", "#"], ["Cakes", "#cakes"], ["Order", "#order"], ["Gallery", "#gallery"], ["Visit", "#contact"]] as const;
const linkCls = "relative inline-flex min-h-11 items-center transition-colors hover:text-gold-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft after:absolute after:bottom-2 after:left-0 after:h-px after:w-0 after:bg-gold-soft after:transition-[width] hover:after:w-full";

export default function Nav({ home = true }: { home?: boolean }) {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const LINKS = home ? HOME_LINKS : MENU_LINKS;
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(home && y > last && y > 240);
      setSolid(y > 40);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);

  const go = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    if (!home) {
      e.preventDefault();
      const next = href.slice(1);
      if (window.location.hash.slice(1) === next) window.dispatchEvent(new HashChangeEvent("hashchange"));
      else window.location.hash = next;
      return;
    }
    if (href === "#") { e.preventDefault(); lenis?.scrollTo(0, { duration: 1.2 }); return; }
    e.preventDefault();
    lenis?.scrollTo(href, { offset: -20, duration: 1.4 });
  };
  const target = (h: string) => h;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 transition-transform duration-500", hidden && !open ? "-translate-y-[130%]" : "translate-y-0")}>
      <nav className={cn("flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-colors duration-300 sm:px-6",
        solid || open ? "border-gold-soft/25 bg-ink-2" : "border-white/15 bg-ink-2/70")}>
        <a href="#" onClick={(e) => { if (!home) { e.preventDefault(); window.location.hash = ""; } }} className="flex items-center gap-2.5" aria-label="Cake Fairy, home">
          <img src="assets/images/logo/logo.webp" alt="Cake Fairy logo" className="h-9 w-9 rounded-full object-cover" />
          <span className="font-display text-xl font-medium tracking-tight">Cake Fairy</span>
        </a>
        <ul className="hidden items-center gap-7 font-ui text-[13px] font-medium text-cream/80 lg:flex">
          {LINKS.map(([l, h]) => (
            <li key={l}><a href={target(h)} onClick={(e) => go(e, h)} className={linkCls}>{l}</a></li>
          ))}
          <li><a href="#menu" onClick={() => setOpen(false)} aria-current={home ? undefined : "page"} className={cn(linkCls, "text-gold-soft", !home && "after:w-full")}>Café Menu</a></li>
        </ul>
        <div className="flex items-center gap-2">
          <a href={target("#order")} onClick={(e) => go(e, "#order")} className="hidden min-h-11 items-center gap-1.5 rounded-full bg-pink px-5 font-ui text-[13px] font-semibold text-white transition-colors hover:bg-pink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft sm:inline-flex">
            Order a cake <ArrowUpRight size={15} />
          </a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 focus-visible:outline-2 focus-visible:outline-gold-soft lg:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="absolute inset-x-4 top-[72px] rounded-3xl border border-gold-soft/20 bg-ink-2 p-6 lg:hidden">
          <ul className="grid gap-1 font-display text-2xl">
            {LINKS.map(([l, h]) => (<li key={l}><a href={target(h)} onClick={(e) => go(e, h)} className="block min-h-11 py-2">{l}</a></li>))}
            <li><a href="#menu" onClick={() => setOpen(false)} aria-current={home ? undefined : "page"} className="block py-2 text-gold-soft">Café Menu{!home && " · you are here"}</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
