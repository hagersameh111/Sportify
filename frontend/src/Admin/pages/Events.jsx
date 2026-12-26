import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import Button from "../components/ui/Button";
import PageHeader from "../components/PageHeader";
import { eventsApi } from "../api/events";

const filters = ["ALL", "DRAFT", "PUBLISHED", "CANCELLED"];
const fmtDate = (value) => new Intl.DateTimeFormat("en-AE", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dubai" }).format(new Date(value));

export default function Events() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);
  const load = useCallback(async () => { try { setError(""); setEvents((await eventsApi.list()).events); } catch (e) { setError(e.message); } }, []);
  useEffect(() => { load(); }, [load]);
  const rows = useMemo(() => events.filter((e) => (filter === "ALL" || e.status === filter) && `${e.title} ${e.city} ${e.sport}`.toLowerCase().includes(q.toLowerCase())), [events, filter, q]);
  const changeStatus = async (event, action) => { setBusy(event.id); setError(""); try { await (action === "publish" ? eventsApi.publish(event.id) : eventsApi.cancel(event.id)); await load(); } catch (e) { setError(e.message); } finally { setBusy(null); } };
  return <>
    <PageHeader title="Events" subtitle={`${events.length} events in the admin system`} actions={<Link to="/admin/events/new"><Button className="bg-quaternary">+ Add Event</Button></Link>} />
    <div className="mb-4 flex flex-wrap items-center gap-3 font-['Poppins',sans-serif]"><div className="flex h-10 min-w-64 flex-1 items-center gap-3 rounded-md border border-zinc-200 bg-white px-4"><Search size={18} className="shrink-0 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, sport or city…" className="w-full bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400" /></div>{filters.map((s) => <button key={s} onClick={() => setFilter(s)} className={`h-9 rounded-md px-4 text-xs font-medium transition-colors ${filter === s ? "bg-tertiary text-primary-fg" : "bg-subtle text-muted hover:text-ink"}`}>{s === "ALL" ? "All" : s[0] + s.slice(1).toLowerCase()}</button>)}</div>
    {error && <p role="alert" className="mb-4 rounded-md bg-danger-soft p-3 text-sm text-danger">{error}</p>}
    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm font-['Poppins',sans-serif]"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-[#F1F3FB] text-xs uppercase tracking-wide text-slate-500"><tr className="border-b border-zinc-200">{["Event", "Date & time (UAE)", "City", "Price", "Status", "Actions"].map((h) => <th key={h} className="px-5 py-4 font-medium">{h}</th>)}</tr></thead><tbody className="divide-y divide-zinc-200">{rows.map((e) => <tr key={e.id}><td className="px-5 py-4"><p className="font-semibold text-[#1E2A5E]">{e.title}</p><p className="text-xs text-slate-500">{e.type === "RACE" ? `Race · ${e.sport}${e.categories.length ? ` · ${e.categories.map((c) => c.name).join(", ")}` : ""}` : `Team event · ${e.teamName} · ${e.sport}`}</p></td><td className="px-5 py-4 text-zinc-600">{fmtDate(e.startsAt)}</td><td className="px-5 py-4">{e.city}</td><td className="px-5 py-4">{e.type === "TEAM" && e.priceAED != null ? `${e.priceAED} AED` : e.type === "RACE" ? "See categories" : "—"}</td><td className="px-5 py-4"><span className={`rounded px-2 py-1 text-xs font-semibold ${e.status === "PUBLISHED" ? "bg-success-soft text-success" : e.status === "CANCELLED" ? "bg-danger-soft text-danger" : "bg-info-soft text-info"}`}>{e.status}</span></td><td className="px-5 py-4"><div className="flex items-center gap-3"><Link className="text-sm font-medium text-primary underline" to={`/admin/events/${e.id}/edit`}>Edit</Link>{e.status === "DRAFT" && <button disabled={busy === e.id} onClick={() => changeStatus(e, "publish")} className="text-sm font-semibold text-success disabled:opacity-50">Publish</button>}{e.status === "PUBLISHED" && <button disabled={busy === e.id} onClick={() => changeStatus(e, "cancel")} className="text-sm font-semibold text-danger disabled:opacity-50">Cancel</button>}</div></td></tr>)}{!rows.length && <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">{events.length ? "No events match this search or status." : "No events yet. Add your first event to get started."}</td></tr>}</tbody></table></div>
  </>;
}
