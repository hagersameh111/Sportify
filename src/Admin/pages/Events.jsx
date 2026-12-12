import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SlidersHorizontal, Search, Trash2 } from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge, { statusTone } from "../components/ui/Badge";
import PageHeader from "../components/PageHeader";
import EditEventModal from "../components/EditEventModal";
import { events as seed, eventStatuses } from "../data/mock";

export default function Events() {
  const [events, setEvents] = useState(seed);
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);

  const rows = useMemo(
    () => events.filter((e) => (filter === "all" || e.status === filter) && `${e.title} ${e.city}`.toLowerCase().includes(q.toLowerCase())),
    [events, filter, q]
  );
  const statusStyles = {
  upcoming: "bg-info-soft text-info",
  ongoing: "bg-warning-soft text-warning",
  completed: "bg-success-soft text-success",
  cancelled: "bg-danger-soft text-danger",
};

  return (
    <>
      <PageHeader
        title="Events" subtitle={`${events.length} total events`}
        actions={<>
        <Link to="/admin/events/new">
  <Button className="bg-quaternary">
    + Add A Team Event
  </Button>
</Link>

<Link to="/admin/submit-event">
  <Button variant="secondary">
    + Add Race
  </Button>
</Link>
        </>}
      />
   <div className="mb-4 flex flex-wrap items-center gap-3 font-['Poppins',sans-serif]">
  <button
    aria-label="Filters"
    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50"
  >
    <SlidersHorizontal size={18} />
  </button>

  <div className="flex h-10 min-w-64 flex-1 items-center gap-3 rounded-md border border-zinc-200 bg-white px-4">
    <Search size={18} className="shrink-0 text-slate-400" />
    <input
      value={q}
      onChange={(e) => setQ(e.target.value)}
      placeholder="Search by title or city…"
      className="w-full bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400"
    />
  </div>

  {["all", ...eventStatuses].map((s) => (
    <button
      key={s}
      onClick={() => setFilter(s)}
     className={`h-9 rounded-md px-5 text-sm font-medium capitalize transition-colors ${
  filter === s
    ? "bg-tertiary text-primary-fg"
    : "bg-subtle text-muted hover:text-ink"
}`}
    >
      {s}
    </button>
  ))}
</div>

    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm font-['Poppins',sans-serif]">
  <table className="w-full min-w-[900px] text-left text-sm">
    <thead className="bg-[#F1F3FB] text-xs uppercase tracking-wide text-slate-500">
      <tr className="border-b border-zinc-200">
        {["Event", "Date & Time", "City", "Price", "Capacity", "Status", "Actions"].map((h) => (
          <th key={h} className="px-5 py-4 font-medium">{h}</th>
        ))}
      </tr>
    </thead>
    <tbody className="divide-y divide-zinc-200">
      {rows.map((e) => (
        <tr key={e.id}>
          <td className="px-5 py-4">
            <p className="font-semibold text-[#1E2A5E]">{e.title}</p>
            <p className="text-xs text-slate-500">{e.category}</p>
          </td>
          <td className="px-5 py-4 text-zinc-600">
            {e.date}
            <br />
            {e.time}
          </td>
          <td className="px-5 py-4 text-zinc-800">{e.city}</td>
          <td className="px-5 py-4 text-zinc-800">{e.price}</td>
          <td className="px-5 py-4">
            <p className="text-zinc-800">{e.registered}/{e.capacity}</p>
            <div className="mt-1 h-1 w-20 rounded-full bg-zinc-200">
              <div
                className="h-full rounded-full bg-[#C93BE0]"
                style={{ width: `${Math.min(100, (e.registered / e.capacity) * 100)}%` }}
              />
            </div>
          </td>
          <td className="px-5 py-4">
            <span className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${statusStyles[e.status] ?? "bg-zinc-100 text-zinc-600"}`}>
              {e.status}
            </span>
          </td>
          <td className="px-5 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setEditing(e)}
                className="h-9 rounded-md border border-zinc-200 bg-white px-4 text-sm font-medium text-slate-800 shadow-sm transition-colors hover:bg-zinc-50"
              >
                Edit
              </button>
              <button
                aria-label="Delete"
                onClick={() => setEvents(events.filter((x) => x.id !== e.id))}
                className="p-1 text-red-300 transition-colors hover:text-red-500"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </td>
        </tr>
      ))}
      {!rows.length && (
        <tr>
          <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
            No events match. Clear the search or add an event.
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>
      {editing && (
        <EditEventModal event={editing} onClose={() => setEditing(null)}
          onSave={(u) => { setEvents(events.map((x) => (x.id === u.id ? u : x))); setEditing(null); }} />
      )}
    </>
  );
}
