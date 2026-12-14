import { useRef, useState } from "react";
import { ChevronDown, ChevronUp, ImageIcon, Plus, Trash2 } from "lucide-react";
import Button from "../ui/Button";
import { Field, Input, Textarea } from "../ui/Field";
import { readImage } from "../../../lib/homeContent";
import { blankItem } from "./validate";

const Err = ({ msg }) => msg && <span role="alert" className="mt-1 block text-[11px] text-danger">{msg}</span>;

function ImageField({ field, value = "", onChange, error }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const uploaded = value.startsWith("data:");
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true); setMsg("");
    try { onChange(await readImage(file)); } catch (er) { setMsg(er.message); } finally { setBusy(false); }
  };
  return (
    <div>
      <span className="mb-1.5 block text-xs font-medium">{field.label} {field.required && <span className="text-accent">*</span>}</span>
      <div className="flex gap-3">
        <span className="grid h-16 w-24 shrink-0 place-items-center overflow-hidden rounded-control border border-line bg-subtle text-primary/30">
          {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <ImageIcon size={22} />}
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <Input aria-label={`${field.label} URL`} aria-invalid={!!error} placeholder="Paste image URL, or upload" readOnly={uploaded}
            value={uploaded ? "Uploaded image" : value} onChange={(e) => onChange(e.target.value)} />
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled={busy} onClick={() => ref.current?.click()}>{busy ? "Processing…" : "Upload image"}</Button>
            {value && <Button size="sm" variant="ghost" onClick={() => onChange("")}>Remove</Button>}
          </div>
        </div>
      </div>
      <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden onChange={pick} />
      {field.hint && <span className="mt-1 block text-[11px] text-muted">{field.hint}</span>}
      <Err msg={msg || error} />
    </div>
  );
}

function ListField({ field, value = [], onChange, path, errors }) {
  const [open, setOpen] = useState(() => new Set(value.length <= 3 ? value.map((_, i) => i) : []));
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const set = (i, item) => onChange(value.map((x, j) => (j === i ? item : x)));
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    setOpen(new Set());
  };
  const add = () => { onChange([...value, blankItem(field.fields)]); setOpen((s) => new Set(s).add(value.length)); };
  const first = field.fields.find((x) => x.type === "text");
  const full = field.max && value.length >= field.max;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold">{field.label} <span className="font-normal text-muted">({value.length})</span></span>
        <Button size="sm" variant="outline" disabled={full} onClick={add}><Plus size={12} /> Add {field.itemLabel ?? "item"}</Button>
      </div>
      {field.hint && <p className="mb-2 text-[11px] text-muted">{field.hint}</p>}
      {!value.length && (
        <p className="rounded-control border border-dashed border-line py-6 text-center text-xs text-muted">No {field.itemLabel ?? "item"}s yet. Use “Add {field.itemLabel ?? "item"}” to create one.</p>
      )}
      <ul className="space-y-2">
        {value.map((item, i) => (
          <li key={i} className="rounded-card border border-line bg-surface">
            <div className="flex items-center gap-1 px-3 py-2">
              <button type="button" onClick={() => toggle(i)} aria-expanded={open.has(i)} className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-semibold">
                <ChevronDown size={14} className={`shrink-0 transition ${open.has(i) ? "" : "-rotate-90"}`} />
                <span className="truncate">{(first && item[first.key]) || `${field.itemLabel ?? "Item"} ${i + 1}`}</span>
              </button>
              <button aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className="p-1 text-muted hover:text-ink disabled:opacity-30"><ChevronUp size={14} /></button>
              <button aria-label="Move down" disabled={i === value.length - 1} onClick={() => move(i, 1)} className="p-1 text-muted hover:text-ink disabled:opacity-30"><ChevronDown size={14} /></button>
              <button aria-label="Remove" onClick={() => { onChange(value.filter((_, j) => j !== i)); setOpen(new Set()); }} className="p-1 text-danger/70 hover:text-danger"><Trash2 size={14} /></button>
            </div>
            {open.has(i) && (
              <div className="space-y-3 border-t border-line p-3">
                <FieldGroup fields={field.fields} data={item} onChange={(d) => set(i, d)} path={`${path}.${i}`} errors={errors} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <Err msg={errors[path]} />
    </div>
  );
}

export function FieldRenderer({ field, value, onChange, path, errors }) {
  const error = errors[path];
  if (field.type === "list") return <ListField field={field} value={value} onChange={onChange} path={path} errors={errors} />;
  if (field.type === "image") return <ImageField field={field} value={value} onChange={onChange} error={error} />;
  const common = { value: value ?? "", maxLength: field.max, placeholder: field.placeholder, "aria-invalid": !!error, onChange: (e) => onChange(e.target.value) };
  return (
    <Field label={field.label} required={field.required} hint={field.hint}>
      {field.type === "textarea" ? <Textarea rows={3} {...common} />
        : field.type === "number" ? <Input type="number" min={field.min} max={field.max} {...common} />
        : <Input {...common} />}
      <Err msg={error} />
    </Field>
  );
}

export default function FieldGroup({ fields, data, onChange, path = "", errors = {} }) {
  return fields.map((f) => (
    <FieldRenderer key={f.key} field={f} value={data?.[f.key]} path={path ? `${path}.${f.key}` : f.key} errors={errors}
      onChange={(v) => onChange({ ...data, [f.key]: v })} />
  ));
}
