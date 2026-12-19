import { Link, useParams } from "react-router-dom";
import { CalendarDays, Route, BedDouble, Clock, Check, ArrowRight, Star } from "lucide-react";
import TourShell from "./TourShell";
import TourHero from "./components/tours/TourHero";
import HotelGallery from "./components/tours/HotelGallery";
import Pic from "./components/tours/Pic";
import { getTour, relatedTour, money } from "../../data/tours";

const H2 = ({ children }) => <h2 className="mb-4 text-2xl font-black uppercase italic tracking-tight">{children}</h2>;

export default function TourDetailsPage() {
  const { slug } = useParams();
  const t = getTour(slug);

  if (!t) return (
    <TourShell>
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-2xl font-black uppercase italic">Tour not found</h1>
        <p className="mt-2 text-muted">This tour may have been removed or the link is incorrect.</p>
        <Link to="/tours" className="mt-6 inline-block rounded-control bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-fg">Browse all tours</Link>
      </div>
    </TourShell>
  );

  const rel = relatedTour(slug);
  const facts = [[CalendarDays, "Travel dates", t.dates], [Route, "Disciplines", t.disciplines], [BedDouble, "Reserved hotel", t.hotelName], [Clock, "Residence", t.duration]];

  return (
    <TourShell>
      <TourHero tour={t} />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-12">
          <section>
            <H2>Description</H2>
            <p className="leading-relaxed text-muted">{t.description}</p>
            <dl className="mt-6 grid divide-line overflow-hidden rounded-card bg-surface sm:grid-cols-2 sm:divide-x [&>div]:border-b [&>div]:border-line [&>div:nth-last-child(-n+2)]:border-b-0">
              {facts.map(([Icon, label, value]) => (
                <div key={label} className="flex items-center gap-4 p-5">
                  <Icon className="shrink-0 text-primary" size={20} aria-hidden />
                  <div><dt className="text-[10px] uppercase text-muted">{label}</dt><dd className="font-medium">{value}</dd></div>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <H2>What's included</H2>
            <ul className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              {t.included.map((x) => <li key={x} className="flex gap-3"><Check size={15} className="mt-0.5 shrink-0 text-secondary" aria-hidden />{x}</li>)}
            </ul>
          </section>

          <section className="grid overflow-hidden rounded-card bg-surface shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <HotelGallery images={t.hotel.images} alt={t.hotelName} className="min-h-64" />
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-tertiary">Your residence</p>
                  <h3 className="text-2xl font-black uppercase italic tracking-tight">{t.hotelName}</h3>
                </div>
                <span className="flex text-warning" aria-label={`${t.hotel.stars} stars`}>{Array.from({ length: t.hotel.stars }, (_, i) => <Star key={i} size={14} className="fill-current" />)}</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-tertiary">{t.hotel.address}</p>
              <p className="mt-3 text-sm text-muted">{t.hotel.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{t.hotel.amenities.map((a) => <li key={a} className="rounded-full bg-subtle px-3 py-1 text-[11px] text-muted">{a}</li>)}</ul>
              <div className="mt-5 border-l-2 border-secondary pl-4">
                <p className="text-[10px] uppercase text-muted">Room arrangement</p>
                <p className="font-semibold">{t.hotel.room}</p>
                <p className="text-xs text-muted">{t.duration} · Daily breakfast included</p>
              </div>
            </div>
          </section>

          <section>
            <H2>Your race-week itinerary</H2>
            <ol className="divide-y divide-line border-y border-line">
              {t.itinerary.map((d) => (
                <li key={d.day} className="grid gap-1 py-5 sm:grid-cols-[7rem_1fr]">
                  <span className="font-mono text-xs font-bold text-primary">DAY {String(d.day).padStart(2, "0")}</span>
                  <div><p className="font-semibold">{d.title}</p><p className="text-sm text-muted">{d.text}</p></div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-8 self-start lg:sticky lg:top-24">
          <div className="rounded-card bg-dark p-6 text-dark-fg">
            <p className="font-mono text-xs uppercase tracking-widest text-secondary">Package price</p>
            <p className="my-3 text-4xl font-black italic">{money(t)}</p>
            <p className="mb-3 text-xs">Including:</p>
            <ul className="space-y-3 border-t border-dark-fg/15 pt-4 text-sm">
              {t.package.map((p) => <li key={p} className="flex items-center gap-3"><Check size={14} className="text-secondary" aria-hidden />{p}</li>)}
            </ul>
            <Link to={`/tours/${t.slug}/reserve`} className="mt-6 flex items-center justify-center gap-2 rounded-control bg-secondary py-3.5 text-xs font-bold uppercase tracking-widest text-secondary-fg hover:opacity-90">
              Reserve your seat <ArrowRight size={14} />
            </Link>
            <p className="mt-4 text-center text-xs text-dark-fg/70">No prepayment needed to request a seat.</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-bold uppercase italic text-muted">Related tour</p>
            <Link to={`/tours/${rel.slug}`} className="group block overflow-hidden rounded-card bg-surface shadow-sm">
              <div className="relative">
                <Pic src={rel.image} alt={rel.title} className="h-36 w-full" />
                <span className="absolute right-0 top-3 bg-secondary px-3 py-1 text-[10px] font-bold uppercase text-secondary-fg">{rel.badge}</span>
                <span className="absolute bottom-2 left-3 flex items-center gap-1.5 font-mono text-[11px] uppercase text-dark-fg [text-shadow:0_1px_6px_var(--c-dark)]"><span aria-hidden>{rel.flag}</span>{rel.city}, {rel.country}</span>
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-tertiary">{rel.eyebrow}</p>
                <h3 className="mt-1 text-lg font-black uppercase italic">{rel.title}</h3>
                <div className="mt-4 flex items-end justify-between border-t border-line pt-3">
                  <div><p className="text-[10px] uppercase text-muted">From / person</p><p className="text-xl font-black italic">{money(rel)}</p></div>
                  <span className="flex items-center gap-1 text-[11px] font-bold uppercase text-secondary">More details <ArrowRight size={12} /></span>
                </div>
              </div>
            </Link>
          </div>
        </aside>
      </div>
    </TourShell>
  );
}
