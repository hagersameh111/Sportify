import { Field, Input, Select, Textarea } from "../ui/Field";
import { days } from "../../data/teams";

/** One training session. `withLocation` adds the location field (used in the details dialog). */
export default function SessionFields({ index, value, onChange, withLocation, onRemove }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value });
  return (
    <div className="rounded-card border border-line bg-subtle/60 p-4">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-semibold text-muted">Session {index + 1}</p>
        {onRemove && <button type="button" onClick={onRemove} className="text-[11px] text-danger hover:underline">Remove</button>}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Day"><Select options={days} value={value.day} onChange={set("day")} /></Field>
        <Field label="Time"><Input type="time" value={value.time} onChange={set("time")} /></Field>
      </div>
      <Field label="Session name" className="mt-3"><Input placeholder="e.g. Team training" value={value.name} onChange={set("name")} /></Field>
      {withLocation && <Field label="Location" className="mt-3"><Input value={value.location} onChange={set("location")} /></Field>}
      <Field label="Training description" className="mt-3">
        <Textarea rows={3} placeholder="Describe the focus, intensity, and goals of this session." value={value.description} onChange={set("description")} />
      </Field>
    </div>
  );
}
