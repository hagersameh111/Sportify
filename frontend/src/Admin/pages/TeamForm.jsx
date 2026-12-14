import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import PageHeader from "../components/PageHeader";
import { Field, Input, Select } from "../components/ui/Field";
import SessionFields from "../components/teams/SessionFields";
import { useTeams, teamsActions } from "../data/teamsStore";
import { sports, statuses, emptyTeam, blankSession } from "../data/teams";

const pad = (arr, n, make) => [...arr, ...Array.from({ length: Math.max(0, n - arr.length) }, make)];
const checklist = ["Team identity and location", "Member count and rating", "Full weekly schedule", "Training descriptions", "Team achievements", "Coach and status"];

const Section = ({ n, title, hint, children }) => (
  <Card className="mb-6 p-6">
    <div className="mb-5 flex items-center gap-3 border-b border-line pb-4">
      <span className="grid h-9 w-9 place-items-center rounded-control bg-subtle text-xs font-bold text-primary">{n}</span>
      <div><h2 className="font-bold">{title}</h2><p className="text-xs text-muted">{hint}</p></div>
    </div>
    {children}
  </Card>
);

/** mode="new" -> Add Team, mode="edit" -> edit /admin/teams/:id */
export default function TeamForm({ mode }) {
  const edit = mode === "edit";
  const nav = useNavigate();
  const { id } = useParams();
  const existing = useTeams().find((t) => String(t.id) === id);
  const [t, setT] = useState(() => {
    const src = edit && existing ? structuredClone(existing) : emptyTeam();
    return { ...src, sessions: pad(src.sessions, 3, blankSession), achievements: pad(src.achievements, 3, () => "") };
  });
  const [tried, setTried] = useState(false);
  const file = useRef(null);
  const set = (k) => (e) => setT({ ...t, [k]: e.target.value });
  const back = () => nav("/admin/teams");

  if (edit && !existing) return <Card className="py-16 text-center text-muted">Team not found. <Link to="/admin/teams" className="text-primary underline">Back to teams</Link></Card>;

  const errors = { name: !t.name.trim() && "Team name is required.", city: !t.city.trim() && "City is required." };
  const err = (k) => tried && errors[k] && <span className="mt-1 block text-[11px] text-danger">{errors[k]}</span>;
  const submit = () => {
    if (errors.name || errors.city) return setTried(true);
    const clean = {
      ...t, name: t.name.trim(), city: t.city.trim(), members: Math.max(0, Number(t.members) || 0), founded: Number(t.founded) || new Date().getFullYear(),
      rating: Math.min(5, Math.max(0, Number(t.rating) || 0)),
      sessions: t.sessions.filter((s) => s.name.trim()), achievements: t.achievements.map((a) => a.trim()).filter(Boolean),
    };
    edit ? teamsActions.update(existing.id, clean) : teamsActions.add(clean);
    back();
  };

  const form = (
    <div className="min-w-0">
      <Section n="01" title="Team information" hint="Basic details shown on the team profile.">
        <p className="mb-2 text-sm font-semibold">Team logo</p>
        <div className="mb-5 flex items-center gap-4 rounded-card border border-dashed border-primary/30 bg-subtle/50 p-3">
          {t.logo
            ? <img src={t.logo} alt="" className="h-14 w-14 rounded-card object-cover" />
            : <span className="grid h-14 w-14 place-items-center rounded-card bg-brand-gradient text-[10px] font-bold text-primary-fg">LOGO</span>}
          <div className="flex-1"><p className="text-sm font-semibold">Upload team logo</p><p className="text-[11px] text-muted">PNG, JPG, WebP, or SVG. Recommended square format.</p></div>
          <Button variant="ghost" size="sm" className="bg-subtle text-primary" onClick={() => file.current?.click()}>Choose file</Button>
          <input ref={file} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden
            onChange={(e) => e.target.files?.[0] && setT({ ...t, logo: URL.createObjectURL(e.target.files[0]) })} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Team name" required><Input placeholder="e.g. City Runners" value={t.name} onChange={set("name")} />{err("name")}</Field>
          <Field label="Sport"><Select options={sports} value={t.sport} onChange={set("sport")} /></Field>
          <Field label="City" required><Input placeholder="e.g. Dubai" value={t.city} onChange={set("city")} />{err("city")}</Field>
          <Field label="Head coach"><Input placeholder="Coach name" value={t.coach} onChange={set("coach")} /></Field>
          <Field label="Members"><Input type="number" min={0} value={t.members} onChange={set("members")} /></Field>
          <Field label="Founded"><Input type="number" min={1900} max={2100} value={t.founded} onChange={set("founded")} /></Field>
          <Field label="Initial rating"><Input type="number" min={0} max={5} step={0.1} value={t.rating} onChange={set("rating")} /></Field>
          <Field label="Status"><Select options={statuses} value={t.status} onChange={set("status")} /></Field>
        </div>
      </Section>

      <Section n="02" title="Training schedule" hint="Add each session with its complete training description.">
        <div className="grid gap-4 lg:grid-cols-3">
          {t.sessions.map((s, i) => (
            <SessionFields key={i} index={i} value={s} onChange={(v) => setT({ ...t, sessions: t.sessions.map((x, j) => (j === i ? v : x)) })} />
          ))}
        </div>
      </Section>

      <Section n="03" title="Achievements" hint="Add awards, wins, milestones, or team recognition.">
        <div className="grid gap-4 md:grid-cols-3">
          {t.achievements.map((a, i) => (
            <Field key={i} label={`Achievement ${i + 1}`}>
              <Input placeholder={i === 0 ? "e.g. Regional league champions" : "Optional achievement"} value={a}
                onChange={(e) => setT({ ...t, achievements: t.achievements.map((x, j) => (j === i ? e.target.value : x)) })} />
            </Field>
          ))}
        </div>
      </Section>
    </div>
  );

  return edit ? (
    <>
      <PageHeader title={existing.name} subtitle="Update the team profile and training plan"
        actions={<>
          <Button variant="ghost" className="bg-subtle" onClick={back}>Cancel</Button>
          <Button variant="ghost" className="bg-subtle text-primary" onClick={() => setT({ ...t, status: t.status === "Active" ? "Paused" : "Active" })}>{t.status === "Active" ? "Pause" : "Resume"}</Button>
          <Button variant="accent" onClick={submit}>Save Changes</Button>
        </>} />
      {form}
    </>
  ) : (
    <>
      <PageHeader title="Add Team" subtitle="Create a complete team profile and training plan"
        actions={<Link to="/admin/teams"><Button variant="outline"><ArrowLeft size={14} className="text-primary" /> Back to teams</Button></Link>} />
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_20rem]">
        {form}
        <Card className="sticky top-8 p-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-primary">New registration</p>
          <h2 className="mb-4 text-lg font-bold">Complete team profile</h2>
          <ul className="mb-5 space-y-3">
            {checklist.map((c) => (
              <li key={c} className="flex items-center gap-3 text-xs"><span className="grid h-5 w-5 place-items-center rounded-full bg-success-soft text-success"><Check size={11} /></span>{c}</li>
            ))}
          </ul>
          <p className="mb-5 rounded-control bg-subtle p-3 text-[11px] text-muted">All information can be updated later from the team details page.</p>
          <Button variant="accent" size="lg" className="mb-2 w-full" onClick={submit}>Create Team</Button>
          <Button variant="ghost" size="lg" className="w-full bg-subtle" onClick={back}>Cancel and return</Button>
        </Card>
      </div>
    </>
  );
}
