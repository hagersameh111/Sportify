import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

/** Shared banner for tour details + reservation pages. */
export default function TourHero({ tour: t, backTo = "/tours" }) {
  return (
    <header className="relative flex min-h-80 items-end overflow-hidden bg-dark text-dark-fg">
      {t.image && <img src={t.image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      <span className="absolute inset-0 bg-linear-to-t from-dark/90 via-dark/50 to-dark/40" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-8 pt-20">
        <Link to={backTo} className="absolute left-6 top-6 flex items-center gap-1 font-mono text-xs uppercase tracking-widest hover:opacity-80"><ChevronLeft size={14} /> Back</Link>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-tertiary">{t.city}, {t.country}</p>
        <h1 className="mt-1 text-3xl font-black uppercase italic tracking-tight md:text-4xl">{t.title}</h1>
        <p className="mt-2 text-sm italic text-highlight">{t.dates}</p>
      </div>
    </header>
  );
}
