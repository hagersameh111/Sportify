import { Link } from "react-router-dom";
import { CalendarDays, Route, BedDouble, Clock, ArrowRight } from "lucide-react";
import Pic from "./Pic";
import { money } from "../../../../data/tours";

export default function TourCard({ tour: t }) {
  const meta = [[CalendarDays, t.dates], [Route, t.disciplines], [BedDouble, t.hotelName], [Clock, t.duration]];
  return (
    <Link to={`/tours/${t.slug}`} className="group flex flex-col overflow-hidden rounded-card bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <Pic src={t.image} alt={t.title} className="h-44 w-full" />
        <span className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-dark/80 to-transparent" />
        <span className="absolute right-0 top-3 bg-secondary px-3 py-1 text-[10px] font-bold uppercase text-secondary-fg">{t.badge}</span>
        <span className="absolute bottom-2 left-3 flex items-center gap-1.5 font-mono text-[11px] uppercase text-dark-fg"><span aria-hidden>{t.flag}</span>{t.city}, {t.country}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-tertiary">{t.eyebrow}</p>
        <h3 className="mt-1 text-xl font-black uppercase italic tracking-tight">{t.title}</h3>
        <p className="mt-2 text-sm text-muted">{t.summary}</p>
        <ul className="mt-4 space-y-1.5 text-xs">
          {meta.map(([Icon, text], i) => <li key={i} className="flex items-center gap-2"><Icon size={13} className="shrink-0 text-primary" />{text}</li>)}
        </ul>
        <div className="mt-auto flex items-end justify-between border-t border-line pt-4">
          <div><p className="text-[10px] uppercase text-muted">From / person</p><p className="text-2xl font-black italic">{money(t)}</p></div>
          <span className="flex items-center gap-1 text-[11px] font-bold uppercase text-secondary">More details <ArrowRight size={13} className="transition group-hover:translate-x-0.5" /></span>
        </div>
      </div>
    </Link>
  );
}
