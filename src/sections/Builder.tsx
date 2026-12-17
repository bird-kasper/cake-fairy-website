import { useMemo, useState } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import { BRANCHES, COLOURS, FLAVOURS, THEMES, TIMES, wa } from "@/lib/data";
import { Heading } from "@/components/Heading";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

type Kind = "cake" | "heart";
const STEPS = ["Cake", "Flavour & look", "Details", "Send"];
const input = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-pink focus:ring-2 focus:ring-pink/25";
const label = "mb-2 block font-ui text-[12px] font-semibold text-ink/70";

export default function Builder() {
  const ref = useReveal<HTMLElement>();
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState<Kind>("cake");
  const [flavours, setFlavours] = useState<string[]>(["Vanilla"]);
  const [colour, setColour] = useState(COLOURS[0].name);
  const [theme, setTheme] = useState("Birthday");
  const [message, setMessage] = useState("");
  const [branch, setBranch] = useState<(typeof BRANCHES)[number]["id"]>("byo");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIMES[0]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");

  const extra = COLOURS.find((c) => c.name === colour)?.extra ?? 0;
  const total = useMemo(() => (kind === "heart" ? 40 : 20 + (Math.max(1, flavours.length) - 1) * 5 + extra), [kind, flavours, extra]);
  const today = new Date().toISOString().slice(0, 10);
  const toggle = (f: string) => setFlavours((a) => (a.includes(f) ? a.filter((x) => x !== f) : a.length < 3 ? [...a, f] : a));
  const ready = name.trim() && contact.trim() && date && date >= today;
  const b = BRANCHES.find((x) => x.id === branch)!;
  const summary = [
    `Hi Cake Fairy, I'd like to order online.`,
    `Cake: ${kind === "heart" ? 'Vintage Heart Cake (8", 2-layer)' : 'Cake Fairy Cake (8" round)'}`,
    kind === "cake" ? `Flavour(s): ${flavours.join(", ") || "—"}` : "",
    `Icing colour: ${colour}`, `Theme: ${theme}`, message && `Cake message: ${message}`,
    `Pickup: ${b.name}, ${date} at ${time}`, `Name: ${name}`, `Contact: ${contact}`, notes && `Special request: ${notes}`,
    `Total: $${total}`,
  ].filter(Boolean).join("\n");

  return (
    <section id="order" ref={ref} className="relative bg-cream px-5 py-28 text-ink sm:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading light eyebrow="Order online" lines={["Design your cake,", <span key="e" className="text-pink">step by step</span>]} />
          <p data-reveal className="mt-7 max-w-md leading-relaxed text-ink/70">Build a classic 8" Cake Fairy Cake or an 8" Vintage Heart Cake and watch the price update live. Themed, wedding or fully customised? WhatsApp your nearest branch and we'll sort it directly.</p>
          <div data-reveal className="mt-10 overflow-hidden rounded-[2rem] bg-ink p-7 text-cream">
            <p className="eyebrow">Your cake, live</p>
            <div className="mt-4 flex items-end justify-between">
              <span className="font-display text-7xl font-medium leading-none text-gold-soft">${total}</span>
              <span className="pb-2 font-ui text-xs text-cream/65">Total cost</span>
            </div>
            <ul className="mt-6 space-y-1.5 border-t border-white/10 pt-5 text-sm text-cream/75">
              <li>{kind === "heart" ? "Vintage Heart Cake · $40" : `Cake Fairy Cake · ${flavours.length || 1} flavour${flavours.length > 1 ? "s" : ""}`}</li>
              {kind === "cake" && <li>{flavours.join(" · ")}</li>}
              <li>Icing: {colour}{extra ? ` (+$${extra})` : ""}</li>
              <li>{theme}{date ? ` · ${date}` : ""}</li>
            </ul>
          </div>
        </div>

        <div data-reveal className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-[0_40px_90px_-40px_rgba(27,22,19,.35)] sm:p-10">
          <ol className="mb-9 flex items-center gap-2" aria-label="Progress">
            {STEPS.map((s, i) => (
              <li key={s} className="flex flex-1 items-center gap-2">
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full font-ui text-xs font-bold transition", i < step ? "bg-gold text-white" : i === step ? "bg-pink text-white" : "bg-ink/8 text-ink/40")}>{i < step ? <Check size={14} /> : i + 1}</span>
                <span className={cn("hidden font-ui text-xs font-semibold sm:block", i === step ? "text-ink" : "text-ink/40")}>{s}</span>
                {i < STEPS.length - 1 && <span className="h-px flex-1 bg-ink/10" />}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {([["cake", "Cake Fairy Cake", "from $20", "assets/images/cakefairycake.webp", 'Our classic 8" round.'], ["heart", "Vintage Heart Cake", "$40", "assets/images/vintageheartcake.webp", '8", 2-layer, heart-shaped.']] as const).map(([k, t, p, img, d]) => (
                <button key={k} onClick={() => setKind(k)} className={cn("group overflow-hidden rounded-3xl border-2 text-left transition", kind === k ? "border-pink shadow-xl" : "border-ink/10 hover:border-ink/30")}>
                  <img src={img} alt={t} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="bg-white p-5"><div className="flex items-baseline justify-between"><h3 className="font-display text-xl font-medium">{t}</h3><span className="font-ui text-sm font-bold text-gold">{p}</span></div><p className="mt-1 text-sm text-ink/70">{d}</p></div>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-8">
              {kind === "cake" && (
                <fieldset><legend className={label}>Flavour(s) — pick up to three</legend>
                  <div className="flex flex-wrap gap-2.5">{FLAVOURS.map((f) => (
                    <button key={f} onClick={() => toggle(f)} aria-pressed={flavours.includes(f)} className={cn("rounded-full border px-5 py-2.5 font-ui text-sm font-semibold transition", flavours.includes(f) ? "border-pink bg-pink text-white" : "border-ink/15 hover:border-ink/40")}>{f}</button>))}</div>
                  <p className="mt-3 text-sm text-ink/70">1 flavour $20 · 2 flavours $25 · 3 flavours $30.</p>
                </fieldset>)}
              <fieldset><legend className={label}>Icing colour</legend>
                <div className="flex flex-wrap gap-3">{COLOURS.map((c) => (
                  <button key={c.name} onClick={() => setColour(c.name)} aria-pressed={colour === c.name} className={cn("flex items-center gap-2.5 rounded-full border py-2 pl-2 pr-5 font-ui text-sm font-semibold transition", colour === c.name ? "border-pink ring-2 ring-pink/25" : "border-ink/15 hover:border-ink/40")}>
                    <span className="h-7 w-7 rounded-full border border-ink/15" style={{ background: c.swatch }} />{c.name}{c.extra ? <span className="text-gold">+${c.extra}</span> : null}</button>))}</div>
                <p className="mt-3 text-sm text-ink/70">Dark shades such as black, red and deep pink can carry a slightly bitter or metallic aftertaste from the colouring. A lighter shade is the safer choice for taste.</p>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label className={label} htmlFor="theme">Theme</label><select id="theme" className={input} value={theme} onChange={(e) => setTheme(e.target.value)}>{THEMES.map((t) => <option key={t}>{t}</option>)}</select></div>
                <div><label className={label} htmlFor="msg">Cake message</label><input id="msg" className={input} maxLength={40} placeholder="Happy Birthday Thandi" value={message} onChange={(e) => setMessage(e.target.value)} /></div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className={label} htmlFor="branch">Pickup location</label>
                <select id="branch" className={input} value={branch} onChange={(e) => setBranch(e.target.value as typeof branch)}>{BRANCHES.map((x) => <option key={x.id} value={x.id}>{x.name} — {x.line}</option>)}</select>
                <p className="mt-2 text-sm text-ink/70">Your order is sent to that branch's WhatsApp.</p></div>
              <div><label className={label} htmlFor="date">Due date</label><input id="date" type="date" min={today} className={input} value={date} onChange={(e) => setDate(e.target.value)} /></div>
              <div><label className={label} htmlFor="time">Collection time</label><select id="time" className={input} value={time} onChange={(e) => setTime(e.target.value)}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select></div>
              <div><label className={label} htmlFor="name">Your name</label><input id="name" autoComplete="name" className={input} value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div><label className={label} htmlFor="contact">Phone / WhatsApp</label><input id="contact" autoComplete="tel" className={input} value={contact} onChange={(e) => setContact(e.target.value)} /></div>
              <div className="sm:col-span-2"><label className={label} htmlFor="notes">Special request</label><textarea id="notes" rows={3} className={input} value={notes} onChange={(e) => setNotes(e.target.value)} /></div>
              <p className="text-sm text-ink/70 sm:col-span-2">Collection is 10:00 AM – 6:00 PM. Please attach any reference photo in the WhatsApp chat so we can confirm final pricing.</p>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className={label}>Review your order</p>
              <pre className="whitespace-pre-wrap rounded-2xl bg-cream p-5 font-body text-[15px] leading-relaxed text-ink/80">{summary}</pre>
              <p className="mt-4 text-sm text-ink/70">Full payment is required upfront to confirm your order. We'll confirm payment options (EcoCash, OneMoney, Visa/Mastercard, InnBucks or FBC transfer) with you in the chat.</p>
              <a href={ready ? wa(b.wa, summary) : undefined} target="_blank" rel="noreferrer" aria-disabled={!ready}
                className={cn("mt-6 inline-flex items-center gap-2 rounded-full px-8 py-4 font-ui text-[15px] font-semibold text-white transition", ready ? "bg-[#1f9d55] hover:bg-[#188046]" : "pointer-events-none bg-ink/25")}>
                Send on WhatsApp <ArrowUpRight size={18} />
              </a>
              {!ready && <p className="mt-3 text-sm text-pink">Add your name, contact and a due date (today or later) in the previous step.</p>}
            </div>
          )}

          <div className="mt-10 flex items-center justify-between">
            <button onClick={() => setStep((s) => Math.max(0, s - 1))} className={cn("font-ui text-sm font-semibold text-ink/70 hover:text-ink", step === 0 && "invisible")}>← Back</button>
            {step < 3 && <button onClick={() => setStep((s) => s + 1)} className="rounded-full bg-ink px-8 py-3.5 font-ui text-sm font-semibold text-cream transition hover:bg-pink">Continue</button>}
            {step === 3 && <button onClick={() => setStep(0)} className="font-ui text-sm font-semibold text-ink/70 hover:text-ink">Start over</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
