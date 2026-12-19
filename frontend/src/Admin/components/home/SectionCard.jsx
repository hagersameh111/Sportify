import Card from "../ui/Card";
import Button from "../ui/Button";
import Switch from "../ui/Switch";

export default function SectionCard({ section, state, onToggle, onEdit }) {
  const { icon: Icon } = section;
  const { visible, content, updatedAt } = state;
  return (
    <Card className={`flex flex-col p-5 transition ${visible ? "" : "bg-subtle/60"}`}>
      <div className="flex items-start gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-control ${visible ? "bg-subtle text-primary" : "bg-line text-muted"}`}><Icon size={18} /></span>
        <div className="min-w-0 flex-1">
          <p className="font-bold">{section.name}</p>
          <p className="mt-0.5 text-xs text-muted">{section.description}</p>
        </div>
      </div>

      <p className="mt-4 truncate rounded-control bg-subtle px-3 py-2 text-xs text-muted" title={section.summary(content)}>{section.summary(content)}</p>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
          <Switch checked={visible} onChange={onToggle} label={`${visible ? "Hide" : "Show"} ${section.name}`} />
          <span className={visible ? "text-success" : "text-muted"}>{visible ? "Visible" : "Hidden"}</span>
        </label>
        <Button variant="accent" size="sm" onClick={onEdit}>Edit content</Button>
      </div>
      <p className="mt-2 text-[11px] text-muted">
        {updatedAt ? `Edited ${new Date(updatedAt).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}` : "Default content"}
      </p>
    </Card>
  );
}
