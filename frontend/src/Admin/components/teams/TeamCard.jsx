import { useState } from "react";
import { Link } from "react-router-dom";
import { MoreHorizontal, ArrowRight, Gem, Star } from "lucide-react";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import TeamLogo from "./TeamLogo";
import { fmtTime } from "../../data/teams";

export default function TeamCard({ team, onView, onToggle, onDelete }) {
  const [menu, setMenu] = useState(false);
  const next = team.sessions[0];
  const item = "block w-full px-4 py-2 text-left text-xs hover:bg-subtle";
  return (
    <Card className="p-5">
      <div className="flex items-start gap-3">
        <TeamLogo team={team} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 font-bold">{team.name}
            <Badge tone={team.status === "Active" ? "success" : "warning"}>{team.status}</Badge></p>
          <p className="text-xs text-muted">{team.sport} · {team.city}</p>
        </div>
        <div className="relative">
          <button aria-label="Team actions" onClick={() => setMenu((m) => !m)} className="p-1 text-muted hover:text-ink"><MoreHorizontal size={18} /></button>
          {menu && (
            <>
              <button aria-label="Close menu" className="fixed inset-0 z-10 cursor-default" onClick={() => setMenu(false)} />
              <div className="absolute right-0 z-20 mt-1 w-36 overflow-hidden rounded-card border border-line bg-surface py-1 shadow-lg">
                <Link to={`/admin/teams/${team.id}`} className={item}>Edit team</Link>
                <button className={item} onClick={() => { onToggle(); setMenu(false); }}>{team.status === "Active" ? "Pause team" : "Resume team"}</button>
                <button className={`${item} text-danger`} onClick={() => { onDelete(); setMenu(false); }}>Delete team</button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="my-4 grid grid-cols-3 divide-x divide-line border-y border-line py-3 text-center">
        <div><p className="font-bold">{team.members}</p><p className="text-[10px] text-muted">Members</p></div>
        <div><p className="font-bold">{team.rating}</p><p className="flex items-center justify-center gap-1 text-[10px] text-muted"><Star size={9} className="fill-current text-accent" /> Rating</p></div>
        <div><p className="font-bold">{team.sessions.length}x</p><p className="text-[10px] text-muted">Weekly</p></div>
      </div>

      {next && (
        <div className="mb-3 rounded-control bg-subtle p-3">
          <p className="flex justify-between text-[10px] uppercase text-muted">Next training <b className="text-primary">{next.day}</b></p>
          <p className="mt-2 text-sm font-semibold">{next.name}</p>
          <p className="text-[11px] text-muted">{fmtTime(next.time)} · {next.location || team.city}</p>
        </div>
      )}
      {team.achievements[0] && (
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-control bg-subtle text-secondary"><Gem size={14} /></span>
          <div><p className="text-[10px] text-muted">Top achievement</p><p className="text-sm font-medium">{team.achievements[0]}</p></div>
        </div>
      )}
      <div className="flex gap-2">
        <button onClick={onView} className="flex flex-1 items-center justify-between rounded-control border border-line px-4 py-2.5 text-sm font-semibold text-primary hover:bg-subtle">
          View team details <ArrowRight size={14} className="text-primary" />
        </button>
        <Link to={`/admin/teams/${team.id}`}><Button variant="outline" className="h-full">Edit</Button></Link>
      </div>
    </Card>
  );
}
