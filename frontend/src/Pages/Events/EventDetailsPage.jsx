import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import { getPublicEvent } from "../../api/events";

const dateFormat = new Intl.DateTimeFormat("en-AE", { timeZone: "Asia/Dubai", dateStyle: "full" });
const timeFormat = new Intl.DateTimeFormat("en-AE", { timeZone: "Asia/Dubai", timeStyle: "short" });

export default function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getPublicEvent(id).then((item) => { if (active) setEvent(item); })
      .catch((e) => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <main className="mx-auto max-w-5xl px-5 py-16 text-center text-zinc-500">Loading event…</main>;
  if (error || !event) return <main className="mx-auto max-w-5xl px-5 py-16 text-center"><h1 className="text-2xl font-black">Event not found</h1><p className="mt-2 text-sm text-zinc-500">{error || "This event is not available."}</p><Link to="/events" className="mt-5 inline-flex items-center gap-2 font-semibold text-violet-700"><ArrowLeft size={16} /> Back to events</Link></main>;

  const place = [event.venue, event.city, "United Arab Emirates"].filter(Boolean).join(", ");
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
  return <main className="min-h-screen bg-zinc-50 pb-16"><div className="mx-auto max-w-6xl px-5 py-7 sm:px-8">
    <Link to="/events" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-zinc-900"><ArrowLeft size={16} /> All events</Link>
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"><div className="relative h-56 bg-zinc-200 sm:h-80"><img src={event.image} alt={event.title} className="h-full w-full object-cover" /><span className="absolute left-4 top-4 rounded-full bg-violet-700 px-3 py-1 text-xs font-bold uppercase text-white">{event.type === "RACE" ? "Race" : "Team event"} · {event.sport}</span></div>
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_300px]"><section><h1 className="text-2xl font-black text-zinc-900 sm:text-4xl">{event.title}</h1><p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-zinc-600">{event.description || "More event information will be added soon."}</p>
        {event.type === "TEAM" ? <div className="mt-7 rounded-xl border border-zinc-200 p-5"><h2 className="font-bold">Organized by</h2><p className="mt-2 text-zinc-700">{event.teamName}</p></div> : <section className="mt-8"><h2 className="mb-3 text-lg font-bold">Race categories</h2>{event.categories.length ? <div className="overflow-hidden rounded-xl border border-zinc-200"><table className="w-full text-left text-sm"><thead className="bg-zinc-50 text-xs uppercase text-zinc-500"><tr><th className="px-4 py-3">Category</th><th className="px-4 py-3">Distance</th><th className="px-4 py-3">Fee</th></tr></thead><tbody className="divide-y divide-zinc-200">{event.categories.map((category) => <tr key={category.id}><td className="px-4 py-3 font-semibold">{category.name}</td><td className="px-4 py-3">{category.distance}</td><td className="px-4 py-3">{category.feeAED == null ? "Not set" : `${category.feeAED} AED`}</td></tr>)}</tbody></table></div> : <p className="text-sm text-zinc-500">Category information is not available yet.</p>}</section>}
      </section>
      <aside className="h-fit rounded-xl bg-zinc-50 p-5"><h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-zinc-500">Event information</h2><div className="space-y-4 text-sm"><p className="flex gap-3"><CalendarDays size={18} className="shrink-0 text-violet-700" /><span>{dateFormat.format(new Date(event.startsAt))}</span></p><p className="flex gap-3"><Clock3 size={18} className="shrink-0 text-violet-700" /><span>{timeFormat.format(new Date(event.startsAt))} UAE time</span></p><p className="flex gap-3"><MapPin size={18} className="shrink-0 text-violet-700" /><span>{place}</span></p>{event.capacity != null && <p className="flex gap-3"><Users size={18} className="shrink-0 text-violet-700" /><span>Capacity: {event.capacity}</span></p>}{event.type === "TEAM" && event.priceAED != null && <p className="border-t border-zinc-200 pt-4 text-lg font-black">{event.priceAED} AED</p>}</div><a href={mapUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-full items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-bold text-zinc-700 hover:bg-zinc-100">Open location in Maps</a></aside>
      </div></div>
    <p className="mt-4 text-center text-xs text-zinc-500">Participant registration is not available yet.</p>
  </div></main>;
}
