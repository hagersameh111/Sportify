import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import Button from "../components/ui/Button";
import PageHeader from "../components/PageHeader";
import TeamCard from "../components/teams/TeamCard";
import TeamDialog from "../components/teams/TeamDialog";
import { useTeams, teamsActions } from "../data/teamsStore";

export default function Teams() {
  const teams = useTeams();
  const [q, setQ] = useState("");
  const [sport, setSport] = useState("All");
  const [viewing, setViewing] = useState(null);

  const sports = useMemo(() => [...new Set(teams.map((t) => t.sport))], [teams]);
  const rows = useMemo(() => {
    const s = q.toLowerCase();
    return teams.filter((t) => (sport === "All" || t.sport === sport) && `${t.name} ${t.city} ${t.coach}`.toLowerCase().includes(s));
  }, [teams, q, sport]);

  const active = teams.filter((t) => t.status === "Active").length;
  const members = teams.reduce((n, t) => n + t.members, 0);
  const avg = teams.length ? (teams.reduce((n, t) => n + Number(t.rating), 0) / teams.length).toFixed(1) : "—";
  const stats = [
    { label: "Total teams", value: teams.length, sub: `Across ${sports.length} sports`, card: "bg-subtle text-primary" },
    { label: "Active teams", value: active, sub: `${teams.length - active} team paused`, card: "bg-success-soft text-success" },
    { label: "Total members", value: members, sub: "Registered athletes", card: "bg-info-soft text-info" },
    { label: "Average rating", value: avg, sub: "★ Platform average", card: "bg-warning-soft text-warning" },
  ];

  return (
    <>
      <PageHeader eyebrow="Community" title="Teams" subtitle="Manage every registered sports team in one place"
        actions={<Link to="/admin/teams/new"><Button variant="accent" size="lg">+ Add Team</Button></Link>} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={`relative overflow-hidden rounded-card border border-line p-5 ${s.card}`}>
            <span className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-current opacity-10" />
            <p className="text-sm text-muted">{s.label}</p>
            <p className="my-1 text-3xl font-bold">{s.value}</p>
            <p className="text-[11px] text-muted">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex min-w-64 flex-1 items-center gap-2 rounded-card border border-line bg-surface px-4 py-3">
          <Search size={18} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search teams, cities or coaches…" className="w-full bg-transparent outline-none placeholder:text-placeholder" />
        </div>
        <div className="flex items-center gap-1 rounded-card border border-line bg-surface p-1">
          {["All", ...sports].map((s) => (
            <button key={s} onClick={() => setSport(s)}
              className={`flex items-center gap-2 rounded-control px-4 py-2 text-xs transition ${sport === s ? "bg-tertiary font-semibold text-tertiary-fg" : "text-muted hover:text-ink"}`}>
              {s}{s !== "All" && <span className="rounded-full bg-subtle px-1.5 text-[10px] text-muted">{teams.filter((t) => t.sport === s).length}</span>}
            </button>
          ))}
        </div>
        <button aria-label="Filters" className="rounded-card border border-line bg-surface p-3"><SlidersHorizontal size={16} /></button>
      </div>

      <p className="mb-4 font-bold">All teams <span className="ml-2 text-xs font-normal text-muted">{rows.length} teams found</span></p>
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {rows.map((t) => (
          <TeamCard key={t.id} team={t} onView={() => setViewing(t.id)}
            onToggle={() => teamsActions.update(t.id, { status: t.status === "Active" ? "Paused" : "Active" })}
            onDelete={() => teamsActions.remove(t.id)} />
        ))}
      </div>
      {!rows.length && <p className="rounded-card bg-subtle py-12 text-center text-muted">No teams match your search.</p>}

      {viewing && <TeamDialog teamId={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}
