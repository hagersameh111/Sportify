import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ChevronRight, Plus, Trash2 } from "lucide-react";
import Button from "../components/ui/Button";
import { Field, Input, Select, Textarea } from "../components/ui/Field";
import { eventsApi } from "../api/events";

const blankCategory = () => ({ name: "", distance: "", feeAED: "", capacity: "" });
const sports = ["Running", "Padel", "Cycling", "Swimming", "Triathlon", "Football"];
const initial = { type: "RACE", title: "", sport: "Running", startsAt: "", city: "", venue: "", imageUrl: "", description: "", teamName: "", priceAED: "", capacity: "", categories: [blankCategory()] };
const localDateTime = (value) => value ? new Date(value).toLocaleString("sv-SE", { timeZone: "Asia/Dubai" }).replace(" ", "T").slice(0, 16) : "";

export default function AddTeamEvent() {
  const nav = useNavigate();
  const { id } = useParams();
  const editing = Boolean(id);
  const [f, setF] = useState(initial);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const set = (key) => (e) => setF((old) => ({ ...old, [key]: e.target.value }));

  useEffect(() => {
    if (!editing) return;
    eventsApi.list().then(({ events }) => {
      const event = events.find((item) => item.id === id);
      if (!event) throw new Error("Event not found.");
      setF({ ...event, startsAt: localDateTime(event.startsAt), priceAED: event.priceAED ?? "", capacity: event.capacity ?? "", categories: event.categories.length ? event.categories.map((c) => ({ ...c, feeAED: c.feeAED ?? "", capacity: c.capacity ?? "" })) : [blankCategory()] });
    }).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [editing, id]);

  const setCategory = (index, key, value) => setF((old) => ({ ...old, categories: old.categories.map((c, i) => i === index ? { ...c, [key]: value } : c) }));
  const submit = async (e) => {
    e.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { ...f, startsAt: new Date(`${f.startsAt}+04:00`).toISOString(), categories: f.type === "RACE" ? f.categories : [] };
      if (editing) await eventsApi.update(id, payload); else await eventsApi.create(payload);
      nav("/admin/events");
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  if (loading) return <p className="py-10 text-center text-muted">Loading event…</p>;
  return <>
    <nav className="mb-8 flex items-center gap-2 text-sm"><Link to="/admin/events" className="italic text-muted">Events</Link><ChevronRight size={14} className="text-accent" /><span className="font-bold italic">{editing ? "Edit event" : "Add event"}</span></nav>
    <form onSubmit={submit} className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-xl border border-line bg-surface p-5 sm:p-7"><h2 className="mb-5 text-base font-bold text-ink">1. Event type</h2><div className="grid gap-3 sm:grid-cols-2">{[{ value: "RACE", title: "Race", hint: "Running, cycling, swimming and other races" }, { value: "TEAM", title: "Team event", hint: "A sports session organized by a team" }].map((option) => <button key={option.value} type="button" disabled={editing} onClick={() => setF((old) => ({ ...old, type: option.value }))} className={`rounded-lg border p-4 text-left disabled:cursor-not-allowed ${f.type === option.value ? "border-primary bg-subtle" : "border-line"}`}><span className="block font-semibold text-ink">{option.title}</span><span className="mt-1 block text-xs text-muted">{option.hint}</span></button>)}</div>{editing && <p className="mt-2 text-xs text-muted">Event type cannot be changed after creation.</p>}</section>
      <section className="rounded-xl border border-line bg-surface p-5 sm:p-7"><h2 className="mb-5 text-base font-bold text-ink">2. Event details</h2><div className="grid gap-4 sm:grid-cols-2">
        {f.type === "TEAM" && <Field label="Team name" required><Input value={f.teamName} onChange={set("teamName")} placeholder="e.g. Dubai Runners" /></Field>}
        <Field label="Sport" required><Select value={f.sport} onChange={set("sport")} options={sports} /></Field>
        <Field label="Event title" required><Input value={f.title} onChange={set("title")} placeholder="e.g. Abu Dhabi 10K" /></Field>
        <Field label="Date and time (UAE)" required><Input type="datetime-local" value={f.startsAt} onChange={set("startsAt")} /></Field>
        <Field label="City" required><Input value={f.city} onChange={set("city")} placeholder="e.g. Abu Dhabi" /></Field>
        <Field label="Venue or meeting point"><Input value={f.venue || ""} onChange={set("venue")} placeholder="e.g. Corniche" /></Field>
        <Field label="Cover image URL" hint="Optional for now; use a link to an image."><Input type="url" value={f.imageUrl || ""} onChange={set("imageUrl")} placeholder="https://…" /></Field>
        {f.type === "TEAM" && <Field label="Price (AED)" hint="Leave blank if the price is not decided."><Input type="number" min="0" step="0.01" value={f.priceAED} onChange={set("priceAED")} /></Field>}
        <Field label="Capacity" hint="Optional. Participant registration is not connected yet."><Input type="number" min="0" value={f.capacity} onChange={set("capacity")} /></Field>
        <Field label="Description" className="sm:col-span-2"><Textarea value={f.description || ""} onChange={set("description")} placeholder="Describe the event…" /></Field>
      </div></section>
      {f.type === "RACE" && <section className="rounded-xl border border-line bg-surface p-5 sm:p-7"><div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="text-base font-bold text-ink">3. Race categories</h2><p className="mt-1 text-xs text-muted">For example, 5K and 10K. Any fee is informational in AED for this first version.</p></div><Button type="button" variant="outline" size="sm" onClick={() => setF((old) => ({ ...old, categories: [...old.categories, blankCategory()] }))}><Plus size={14} /> Add category</Button></div>
        <div className="space-y-3">{f.categories.map((category, index) => <div key={index} className="grid gap-3 rounded-lg border border-line p-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end"><Field label="Category name" required><Input value={category.name} onChange={(e) => setCategory(index, "name", e.target.value)} placeholder="5K" /></Field><Field label="Distance" required><Input value={category.distance} onChange={(e) => setCategory(index, "distance", e.target.value)} placeholder="5 km" /></Field><Field label="Fee (AED)"><Input type="number" min="0" step="0.01" value={category.feeAED} onChange={(e) => setCategory(index, "feeAED", e.target.value)} /></Field><button type="button" aria-label="Remove category" disabled={f.categories.length === 1} onClick={() => setF((old) => ({ ...old, categories: old.categories.filter((_, i) => i !== index) }))} className="flex h-10 items-center justify-center rounded px-3 text-danger disabled:opacity-30"><Trash2 size={16} /></button></div>)}</div>
      </section>}
      {error && <p role="alert" className="rounded-md bg-danger-soft p-3 text-sm text-danger">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-subtle p-4"><p className="text-xs text-muted">The event is saved as a draft. An admin can publish it from the events list.</p><div className="flex gap-3"><Button type="button" variant="ghost" onClick={() => nav("/admin/events")}>Cancel</Button><Button type="submit" variant="accent" disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Save draft"}</Button></div></div>
    </form>
  </>;
}
