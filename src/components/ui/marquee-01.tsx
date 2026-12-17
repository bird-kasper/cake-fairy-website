import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee-01-utils/marquee";

export interface MarqueeReview { name: string; meta: string; stars: number; text: string }

const ReviewCard = ({ name, meta, stars, text }: MarqueeReview) => (
  <Card className="relative h-full w-72 cursor-default overflow-hidden border-white/10 bg-card p-5 text-cream shadow-none transition-colors duration-200 hover:border-gold-soft/50 sm:w-80">
    <CardContent className="flex flex-col gap-3 p-0">
      <div className="flex flex-row items-center gap-3">
        <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pink font-display text-base font-medium text-white">{name[0]}</span>
        <div className="flex min-w-0 flex-col">
          <p className="truncate text-sm font-medium text-cream">{name}</p>
          <p className="truncate text-xs text-cream/70">{meta}</p>
        </div>
      </div>
      <div className="flex gap-0.5 text-gold-soft" role="img" aria-label={`${stars} out of 5 stars`}>
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill={i < stars ? "currentColor" : "none"} strokeWidth={1.6} />)}
      </div>
      <p className="text-sm leading-relaxed text-cream/90">“{text}”</p>
    </CardContent>
  </Card>
);

/** Two rows of review cards drifting in opposite directions; each row pauses on hover. */
export default function TestimonialMarquee({ reviews }: { reviews: MarqueeReview[] }) {
  const half = Math.ceil(reviews.length / 2);
  const firstRow = reviews.slice(0, half);
  const secondRow = reviews.slice(half);
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden" role="group" aria-label="Customer reviews">
      <Marquee pauseOnHover className="[--duration:22s]">
        {firstRow.map((r) => <ReviewCard key={r.name} {...r} />)}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:22s]">
        {secondRow.map((r) => <ReviewCard key={r.name} {...r} />)}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-ink to-transparent sm:w-1/5" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-ink to-transparent sm:w-1/5" />
    </div>
  );
}
