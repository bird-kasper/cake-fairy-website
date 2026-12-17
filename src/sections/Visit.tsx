import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { BRANCHES, BRAND, HOURS } from "@/lib/data";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";

export default function Visit() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="contact" ref={ref} className="relative bg-gradient-to-b from-ink to-ink-2 px-5 pb-10 pt-28 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <Heading lines={["Three locations,", "one taste of heaven"]} />
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BRANCHES.map((b) => (
            <article key={b.id} data-reveal className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8 transition hover:border-gold-soft/40">
              <h3 className="font-display text-2xl font-medium">{b.name}</h3>
              <p className="mt-5 flex gap-3 text-cream/75"><MapPin size={18} className="mt-1 shrink-0 text-pink" /><span>{b.line}<br /><span className="text-sm text-cream/65">{b.note}</span></span></p>
              <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="mt-3 flex min-h-11 items-center gap-3 text-cream/75 hover:text-gold-soft"><Phone size={18} className="text-pink" />{b.phone}</a>
              <a href={b.map} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center font-ui text-sm font-semibold text-gold-soft hover:underline">Get directions</a>
            </article>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div data-reveal className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8">
            <p className="flex items-center gap-3 font-display text-2xl font-medium"><Clock size={20} className="text-pink" />Hours</p>
            <dl className="mt-5 space-y-3">{HOURS.map(([d, h]) => (<div key={d} className="flex justify-between border-b border-white/10 pb-3 text-cream/75"><dt>{d}</dt><dd className="font-ui font-semibold text-gold-soft">{h}</dd></div>))}</dl>
          </div>
          <form data-reveal className="rounded-[1.75rem] border border-gold-soft/25 bg-white/[0.04] p-8"
            onSubmit={(e) => { e.preventDefault(); const em = new FormData(e.currentTarget).get("email"); window.location.href = `mailto:${BRAND.email}?subject=Stay%20Sweet%20signup&body=Please%20add%20${encodeURIComponent(String(em))}%20to%20your%20specials%20list.`; }}>
            <p className="font-ui text-sm font-medium text-gold-soft">Stay sweet</p>
            <p className="mt-3 font-display text-2xl font-medium">Get our specials &amp; promotions by email</p>
            <p className="mt-2 text-sm text-cream/70">Be first to know about discounts, seasonal cakes and class openings. No spam.</p>
            <div className="mt-5 flex gap-2">
              <label className="sr-only" htmlFor="em">Email</label>
              <input id="em" name="email" type="email" required placeholder="you@email.com" className="min-w-0 flex-1 rounded-full border border-white/15 bg-ink-2/60 px-5 py-3 text-sm outline-none focus:border-gold-soft" />
              <button className="rounded-full bg-pink px-6 py-3 font-ui text-sm font-semibold text-white hover:bg-pink/85">Subscribe</button>
            </div>
            <a href={`mailto:${BRAND.email}`} className="mt-4 flex min-h-11 items-center gap-2 text-sm text-cream/70 hover:text-gold-soft"><Mail size={15} />{BRAND.email}</a>
          </form>
        </div>
      </div>
    </section>
  );
}
