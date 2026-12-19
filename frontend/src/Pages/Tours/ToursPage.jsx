import { useMemo, useState } from "react";
import { Search, CalendarDays, MailCheck, CircleCheck } from "lucide-react";
import TourShell from "./TourShell";
import TourCard from "./components/tours/TourCard";
import { getTours } from "../../data/tours";

const why = [
  ["Guaranteed entry", "Secure access to selected races and distances."],
  ["Runner-first stays", "Hotels selected for start-line access and recovery."],
  ["Local race experts", "Course insight, city stories and on-ground support."],
];
const steps = [
  [CalendarDays, "Reserve Your Seat", "Select your marathon tour and submit your reservation request."],
  [MailCheck, "Receive Payment Link", "Our team will contact you and send a secure payment link by email."],
  [CircleCheck, "Confirm Your Spot", "Once payment is completed, your seat is officially confirmed."],
];

export default function ToursPage() {
  const tours = getTours();
  const [q, setQ] = useState("");
  const destinations = useMemo(() => [...new Map(tours.map((t) => [t.country, t.flag])).entries()], [tours]);
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tours.filter((t) => !s || `${t.title} ${t.city} ${t.country} ${t.hotelName} ${t.disciplines}`.toLowerCase().includes(s));
  }, [tours, q]);

  return (
    <TourShell>
      <section className="relative overflow-hidden bg-dark px-6 py-20 text-center text-dark-fg">
        <span className="absolute inset-0 bg-primary/60" />
        <div className="relative mx-auto max-w-3xl">
          <h1 className="text-3xl font-semibold uppercase tracking-wide md:text-4xl">Majors Marathon Tours</h1>
          <p className="mt-4 text-sm text-dark-fg/85 md:text-base">Join the world's most iconic marathons through our exclusive tour packages. From race entry to travel support, we help you secure your spot on the world stage.</p>
          <label className="mt-6 flex items-center gap-3 rounded-card border border-dark-fg/20 bg-dark-fg/10 px-4 py-3 backdrop-blur">
            <Search size={16} aria-hidden /><span className="sr-only">Search destinations or trips</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search destinations or trips…" className="w-full bg-transparent text-sm placeholder:text-dark-fg/60 focus:outline-none" />
          </label>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {destinations.map(([country, flag]) => (
              <button key={country} aria-pressed={q === country} onClick={() => setQ(q === country ? "" : country)}
                className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs transition ${q === country ? "border-dark-fg bg-dark-fg text-dark" : "border-dark-fg/25 bg-dark-fg/10 hover:bg-dark-fg/20"}`}>
                <span aria-hidden>{flag}</span>{country}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-tertiary">Travel. Run. Remember.</p>
        <h2 className="mt-1 text-3xl font-black uppercase italic tracking-tight md:text-4xl">Run the world's <span className="bg-brand-gradient bg-clip-text text-transparent">legendary</span> routes</h2>
        <p className="mt-3 max-w-4xl text-sm text-muted">Every package brings your race entry, hotel and destination experience together in one seamless trip. Our Majors Marathon Tours are designed for runners who dream of competing in the world's top marathon events.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{rows.map((t) => <TourCard key={t.slug} tour={t} />)}</div>
        {!rows.length && (
          <div className="rounded-card bg-surface py-14 text-center">
            <p className="font-semibold">No tours match “{q}”.</p>
            <button onClick={() => setQ("")} className="mt-2 text-sm font-semibold text-tertiary underline">Clear search</button>
          </div>
        )}
      </section>

      <section className="bg-dark py-16 text-dark-fg">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-secondary">Why travel with us</p>
          <h2 className="mt-1 text-3xl font-black uppercase italic tracking-tight md:text-4xl">Your race. Our logistics.</h2>
          <div className="mt-10 grid divide-dark-fg/10 border border-dark-fg/10 md:grid-cols-3 md:divide-x">
            {why.map(([title, text], i) => (
              <div key={title} className="bg-dark-fg/5 p-8">
                <p className="font-mono text-xs text-secondary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 text-xl font-black uppercase italic">{title}</h3>
                <p className="mt-2 text-sm text-dark-fg/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="text-2xl font-medium uppercase tracking-wide text-ink/80 md:text-3xl">Reservation process</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {steps.map(([Icon, title, text]) => (
            <li key={title}>
              <Icon className="mx-auto text-ink" size={28} aria-hidden />
              <h3 className="mt-4 font-semibold text-primary">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </TourShell>
  );
}
