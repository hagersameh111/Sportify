import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const Switch = ({ checked, disabled, onChange, label }) => (
  <button role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={() => onChange(!checked)}
    className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed disabled:opacity-50 ${checked ? "bg-primary" : "bg-line"}`}>
    <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-surface shadow transition ${checked ? "translate-x-5" : ""}`} />
  </button>
);

export default function SectionCard({ section, state, onToggle, onEdit }) {
  const { icon: Icon } = section;
  const { visible, content, updatedAt } = state;
  return (
    <Card className={`flex flex-col p-5 ${visible ? "" : "bg-subtle/50"}`}>
      <div className="flex items-start gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-control ${visible ? "bg-subtle text-primary" : "bg-line text-muted"}`}><Icon size={18} /></span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 font-bold">{section.name}
            <Badge tone={visible ? "success" : "neutral"}>{visible ? "Visible" : "Hidden"}</Badge></p>
          <p className="mt-0.5 text-xs text-muted">{section.description}</p>
        </div>
        <Switch checked={visible} disabled={!section.canHide && section.canHide !== undefined} label={`${visible ? "Hide" : "Show"} ${section.name}`}
          onChange={onToggle} />
      </div>
      <p className="mt-4 truncate rounded-control bg-subtle px-3 py-2 text-xs text-muted">{section.summary(content)}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-[11px] text-muted">
          {section.canHide === false ? "Always visible · " : ""}{updatedAt ? `Edited ${new Date(updatedAt).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}` : "Default content"}
        </span>
        <Button variant="outline" size="sm" onClick={onEdit}>Edit content</Button>
      </div>
    </Card>
  );
}
