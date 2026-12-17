import { STATS } from "@/lib/data";

export default function Stats() {
  return (
    <section className="border-y border-white/10 bg-ink-2/80 px-5 py-20 sm:px-10">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-12 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <dt className="font-display text-[clamp(2.6rem,5.5vw,4.5rem)] font-medium leading-none tabular-nums text-gold-soft">{s.value}</dt>
            <dd className="mt-3 text-sm text-cream/70">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
