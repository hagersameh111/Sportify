import { useState } from "react";
import { X, Star } from "lucide-react";
import Button from "../ui/Button";
import { Field, Input, Select } from "../ui/Field";
import SessionFields from "./SessionFields";
import TeamLogo from "./TeamLogo";
import { useTeams, teamsActions } from "../../data/teamsStore";
import { sports, fmtTime, blankSession } from "../../data/teams";

const Sub = ({ eyebrow, title, onBack }) => (
  <div className="mb-5 flex items-start justify-between">
    <div><p className="text-[10px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p><h3 className="text-xl font-bold">{title}</h3></div>
    <button onClick={onBack} className="rounded-control bg-subtle px-3 py-1 text-[11px] font-semibold text-primary">Back</button>
  </div>
);
const Actions = ({ onCancel, onSave, label, disabled }) => (
  <div className="mt-5 flex justify-end gap-2">
    <Button variant="ghost" className="bg-subtle" onClick={onCancel}>Cancel</Button>
    <Button variant="accent" disabled={disabled} onClick={onSave}>{label}</Button>
  </div>
);

export default function TeamDialog({ teamId, onClose }) {
  const team = useTeams().find((t) => t.id === teamId);
  const [view, setView] = useState("details");
  const [draft, setDraft] = useState(null);
  if (!team) return null;

  const go = (v, d = null) => { setDraft(d); setView(v); };
  const back = () => go("details");
  const save = (patch) => { teamsActions.update(team.id, patch); back(); };
  const box = "rounded-control border border-line p-3";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/50 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={team.name} onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-y-auto rounded-card bg-surface p-6 shadow-xl">
        <header className="mb-5 flex items-center gap-4 border-b border-line pb-5">
          <TeamLogo team={team} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-primary">{team.sport} team</p>
            <h2 className="truncate text-xl font-bold">{team.name}</h2>
            <p className="text-sm text-muted">{team.city} · Founded {team.founded}</p>
          </div>
          <button aria-label="Close" onClick={onClose} className="rounded-control bg-subtle p-2 text-muted hover:text-ink"><X size={16} /></button>
        </header>

        {view === "details" && (
          <>
            <div className="mb-6 grid grid-cols-3 gap-3">
              {[["Members", team.members], ["Rating", <span key="r" className="flex items-center gap-1"><Star size={14} className="fill-current text-accent" />{team.rating}</span>], ["Status", team.status]].map(([l, v]) => (
                <div key={l} className="rounded-control bg-subtle p-3"><p className="text-[10px] uppercase text-muted">{l}</p><p className="mt-1 text-lg font-bold">{v}</p></div>
              ))}
            </div>

            <div className="mb-2 flex items-center justify-between"><h3 className="font-bold">Training schedule</h3>
              <button onClick={() => go("schedule", team.sessions.map((s) => ({ ...s })))} className="text-xs font-semibold text-primary">Edit schedule</button></div>
            <ul className="mb-6 divide-y divide-line rounded-card border border-line">
              {team.sessions.map((s, i) => (
                <li key={i} className="p-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-control bg-subtle text-[11px] font-bold text-primary">{s.day}</span>
                    <div className="flex-1"><p className="font-semibold">{s.name}</p><p className="text-[11px] text-muted">{fmtTime(s.time)}</p></div>
                    <span className="text-xs text-muted">{s.location || team.city}</span>
                  </div>
                  {s.description && <p className="mt-2 text-sm text-muted">{s.description}</p>}
                </li>
              ))}
              {!team.sessions.length && <li className="p-4 text-center text-sm text-muted">No sessions yet.</li>}
            </ul>

            <div className="mb-2 flex items-center justify-between"><h3 className="font-bold">Achievements</h3>
              <button onClick={() => go("achievement", "")} className="text-xs font-semibold text-primary">Add achievement</button></div>
            <ul className="mb-6 space-y-2">
              {team.achievements.map((a, i) => (
                <li key={i} className="flex items-center gap-3 rounded-control bg-subtle px-3 py-3 text-sm">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-surface text-[11px] font-bold text-secondary">{i + 1}</span>{a}
                </li>
              ))}
              {!team.achievements.length && <li className="text-sm text-muted">No achievements yet.</li>}
            </ul>

            <div className="mb-8 grid grid-cols-2 gap-3">
              <div className={box}><p className="text-[11px] text-muted">Head coach</p><p className="font-semibold">{team.coach || "—"}</p></div>
              <div className={box}><p className="text-[11px] text-muted">Team ID</p><p className="font-semibold">{team.code}</p></div>
            </div>
            <div className="mt-auto flex flex-wrap justify-between gap-2">
              <Button variant="ghost" className="bg-subtle" onClick={() => teamsActions.update(team.id, { status: team.status === "Active" ? "Paused" : "Active" })}>
                {team.status === "Active" ? "Pause team" : "Resume team"}</Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => go("members", String(team.members))}>Manage members</Button>
                <Button variant="accent" onClick={() => go("edit", { name: team.name, sport: team.sport, rating: team.rating, city: team.city, coach: team.coach })}>Edit team</Button>
              </div>
            </div>
          </>
        )}

        {view === "schedule" && (
          <>
            <Sub eyebrow="Training" title="Edit schedule" onBack={back} />
            <div className="space-y-4">
              {draft.map((s, i) => (
                <SessionFields key={i} index={i} value={s} withLocation
                  onChange={(v) => setDraft(draft.map((x, j) => (j === i ? v : x)))} onRemove={() => setDraft(draft.filter((_, j) => j !== i))} />
              ))}
            </div>
            <button onClick={() => setDraft([...draft, { ...blankSession(), location: team.city }])} className="mt-3 w-full rounded-control border border-dashed border-line py-2.5 text-xs font-semibold text-primary hover:bg-subtle">+ Add session</button>
            <Actions onCancel={back} label="Save schedule" onSave={() => save({ sessions: draft })} />
          </>
        )}

        {view === "achievement" && (
          <>
            <Sub eyebrow="Recognition" title="Add achievement" onBack={back} />
            <Field label="Achievement title" hint="This achievement will appear on the team profile immediately.">
              <Input autoFocus placeholder="e.g. Regional league champions" value={draft} onChange={(e) => setDraft(e.target.value)} />
            </Field>
            <Actions onCancel={back} label="Add achievement" disabled={!draft.trim()} onSave={() => save({ achievements: [...team.achievements, draft.trim()] })} />
          </>
        )}

        {view === "members" && (
          <>
            <Sub eyebrow="Roster" title="Manage members" onBack={back} />
            <div className="mb-5 rounded-card bg-subtle py-6 text-center">
              <p className="text-xs text-muted">Current team size</p><p className="text-4xl font-black text-secondary">{team.members}</p><p className="text-xs text-muted">Registered members</p>
            </div>
            <Field label="Update member count" hint="Use this control when members join or leave the team.">
              <Input type="number" min={0} value={draft} onChange={(e) => setDraft(e.target.value)} />
            </Field>
            <Actions onCancel={back} label="Save members" disabled={draft === "" || Number(draft) < 0} onSave={() => save({ members: Number(draft) })} />
          </>
        )}

        {view === "edit" && (
          <>
            <Sub eyebrow="Team profile" title="Edit team" onBack={back} />
            <div className="space-y-4">
              <Field label="Team name"><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Sport"><Select options={sports} value={draft.sport} onChange={(e) => setDraft({ ...draft, sport: e.target.value })} /></Field>
                <Field label="Rating"><Input type="number" min={0} max={5} step={0.1} value={draft.rating} onChange={(e) => setDraft({ ...draft, rating: e.target.value })} /></Field>
              </div>
              <Field label="City"><Input value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })} /></Field>
              <Field label="Head coach"><Input value={draft.coach} onChange={(e) => setDraft({ ...draft, coach: e.target.value })} /></Field>
            </div>
            <Actions onCancel={back} label="Save changes" disabled={!draft.name.trim()}
              onSave={() => save({ ...draft, name: draft.name.trim(), rating: Math.min(5, Math.max(0, Number(draft.rating) || 0)) })} />
          </>
        )}
      </div>
    </div>
  );
}
