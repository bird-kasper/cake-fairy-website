const WORDS = ["Wedding cakes", "Custom creations", "3D sculpted", "Desserts", "Baking classes", "Fairy Café"];
export default function Marquee() {
  return (
    <div className="border-y border-white/10 bg-ink-2/80 px-5 py-5">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 font-display text-xl text-cream/80 sm:text-2xl">
        {WORDS.map((w) => (
          <li key={w} className="flex items-center gap-8">{w}<span aria-hidden className="hidden h-1.5 w-1.5 rounded-full bg-pink last:hidden sm:block" /></li>
        ))}
      </ul>
    </div>
  );
}
