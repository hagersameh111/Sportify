import { useRef, useState } from "react";
import { ChevronDown, ChevronUp, Copy, ImageIcon, Plus, Trash2, UploadCloud } from "lucide-react";
import Button from "../ui/Button";
import { Input, Textarea } from "../ui/Field";
import { readImage } from "../../../lib/homeContent";
import { pageSuggestions } from "../../data/homeSchema";
import { blankItem } from "./validate";

const Err = ({ msg }) => msg && <span role="alert" className="mt-1 block text-[11px] font-medium text-danger">{msg}</span>;

/** Label row (+ optional right-side counter), control, hint/error. `data-error` lets the editor scroll to problems. */
function Wrap({ field, error, count, children }) {
  return (
    <div data-error={error ? "" : undefined}>
      <label className="block">
        <span className="mb-1.5 flex items-center justify-between text-xs font-semibold">
          <span>{field.label}{field.required && <span className="text-accent"> *</span>}</span>{count}
        </span>
        {children}
      </label>
      {field.hint && !error && <span className="mt-1 block text-[11px] text-muted">{field.hint}</span>}
      <Err msg={error} />
    </div>
  );
}

function TextLike({ field, value = "", onChange, path, error }) {
  const common = { value, maxLength: field.max, placeholder: field.placeholder, "aria-invalid": !!error, onChange: (e) => onChange(e.target.value) };
  const count = field.max ? <span className={`font-normal ${value.length >= field.max * 0.9 ? "text-warning" : "text-muted"}`}>{value.length}/{field.max}</span> : null;
  const listId = `pages-${path}`;
  return (
    <Wrap field={field} error={error} count={count}>
      {field.type === "textarea" ? <Textarea rows={3} {...common} />
        : field.type === "url" ? (
          <>
            <Input {...common} list={listId} autoComplete="off" placeholder={field.placeholder ?? "Pick a page or paste a link"} />
            <datalist id={listId}>{pageSuggestions.map(([u, n]) => <option key={u} value={u}>{n}</option>)}</datalist>
          </>
        ) : <Input {...common} />}
    </Wrap>
  );
}

function SliderField({ field, value, onChange, error }) {
  const v = Number(value) || field.min || 0;
  return (
    <Wrap field={field} error={error} count={<b className="text-sm text-primary">{v}{field.unit ? ` ${field.unit}` : ""}</b>}>
      <input type="range" min={field.min} max={field.max} step={field.step ?? 1} value={v} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-primary" />
      <span className="flex justify-between text-[10px] text-muted"><span>{field.min}</span><span>{field.max}</span></span>
    </Wrap>
  );
}

function ImageField({ field, value = "", onChange, error }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [over, setOver] = useState(false);
  const [urlMode, setUrlMode] = useState(false);
  const uploaded = value.startsWith("data:");
  const h = field.compact ? "h-24" : "h-36";

  const load = async (file) => {
    if (!file) return;
    setBusy(true); setMsg("");
    try { onChange(await readImage(file)); } catch (er) { setMsg(er.message); } finally { setBusy(false); }
  };
  const drop = (e) => { e.preventDefault(); setOver(false); load(e.dataTransfer.files?.[0]); };

  return (
    <div data-error={error || msg ? "" : undefined}>
      <span className="mb-1.5 block text-xs font-semibold">{field.label}{field.required && <span className="text-accent"> *</span>}</span>
      {value ? (
        <div className={`relative overflow-hidden rounded-card border border-line bg-subtle ${h}`}>
          <img src={value} alt="" className={`h-full w-full ${field.compact ? "object-contain p-2" : "object-cover"}`} />
          <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-linear-to-t from-dark/80 to-transparent p-2 pt-6">
            <Button type="button" size="sm" variant="outline" onClick={() => ref.current?.click()}>Replace</Button>
            <Button type="button" size="sm" variant="outline" onClick={() => onChange("")}><Trash2 size={12} /> Remove</Button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => ref.current?.click()} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={drop}
          className={`flex w-full flex-col items-center justify-center gap-1 rounded-card border-2 border-dashed text-sm text-muted transition ${h} ${over ? "border-primary bg-subtle" : "border-line hover:border-primary/50 hover:bg-subtle"}`}>
          {busy ? <span className="font-semibold text-ink">Processing…</span> : (
            <>
              <UploadCloud size={22} className="text-primary" />
              <span className="font-semibold text-ink">Drop an image, or click to upload</span>
              <span className="text-[11px]">PNG, JPG, WEBP or SVG</span>
            </>
          )}
        </button>
      )}
      <button type="button" onClick={() => setUrlMode((x) => !x)} className="mt-1.5 text-[11px] font-semibold text-tertiary hover:underline">{urlMode ? "Hide URL field" : "Or paste an image URL"}</button>
      {urlMode && <Input className="mt-1.5" aria-label={`${field.label} URL`} placeholder="https://…" value={uploaded ? "" : value} onChange={(e) => onChange(e.target.value)} />}
      <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden onChange={(e) => { load(e.target.files?.[0]); e.target.value = ""; }} />
      {field.hint && !error && !msg && <span className="mt-1 block text-[11px] text-muted">{field.hint}</span>}
      <Err msg={msg || error} />
    </div>
  );
}

function ListField({ field, value = [], onChange, path, errors }) {
  const [open, setOpen] = useState(() => new Set(value.length <= 3 ? value.map((_, i) => i) : []));
  const label = field.itemLabel ?? "item";
  const hasErr = (i) => Object.keys(errors).some((k) => k.startsWith(`${path}.${i}.`));
  const isOpen = (i) => open.has(i) || hasErr(i);
  const reindex = (fn, extra) => setOpen((s) => { const n = new Set([...s].map(fn).filter((x) => x !== null)); if (extra != null) n.add(extra); return n; });
  const full = field.max && value.length >= field.max;
  const firstText = field.fields.find((x) => x.type === "text");
  const firstImg = field.fields.find((x) => x.type === "image");

  const set = (i, item) => onChange(value.map((x, j) => (j === i ? item : x)));
  const add = () => { if (full) return; onChange([...value, blankItem(field.fields)]); reindex((x) => x, value.length); };
  const remove = (i) => { onChange(value.filter((_, j) => j !== i)); reindex((x) => (x === i ? null : x > i ? x - 1 : x)); };
  const dup = (i) => { if (full) return; onChange([...value.slice(0, i + 1), structuredClone(value[i]), ...value.slice(i + 1)]); reindex((x) => (x > i ? x + 1 : x), i + 1); };
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const next = [...value]; [next[i], next[j]] = [next[j], next[i]];
    onChange(next); reindex((x) => (x === i ? j : x === j ? i : x));
  };
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const allOpen = value.length > 0 && value.every((_, i) => isOpen(i));
  const iconBtn = "grid h-7 w-7 place-items-center rounded-control text-muted hover:bg-subtle hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div data-error={errors[path] ? "" : undefined}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold">{field.label} <span className="ml-1 rounded-full bg-subtle px-2 py-0.5 text-[10px] font-bold text-primary">{value.length}</span></span>
        <div className="flex items-center gap-2">
          {value.length > 1 && <button type="button" onClick={() => setOpen(allOpen ? new Set() : new Set(value.map((_, i) => i)))} className="text-[11px] font-semibold text-tertiary hover:underline">{allOpen ? "Collapse all" : "Expand all"}</button>}
          <Button type="button" size="sm" variant="outline" disabled={full} onClick={add}><Plus size={12} /> Add {label}</Button>
        </div>
      </div>
      {field.hint && <p className="mb-2 text-[11px] text-muted">{field.hint}</p>}

      {!value.length ? (
        <button type="button" onClick={add} className="flex w-full flex-col items-center gap-1 rounded-card border-2 border-dashed border-line py-8 text-xs text-muted hover:border-primary/50 hover:bg-subtle">
          <Plus size={18} className="text-primary" /><span className="font-semibold text-ink">No {label}s yet</span>Click to add your first {label}
        </button>
      ) : (
        <ul className="space-y-2">
          {value.map((item, i) => (
            <li key={i} className={`rounded-card border bg-surface ${hasErr(i) ? "border-danger/50" : "border-line"}`}>
              <div className="flex items-center gap-1 p-2">
                <button type="button" onClick={() => toggle(i)} aria-expanded={isOpen(i)} className="flex min-w-0 flex-1 items-center gap-2 rounded-control px-1 py-1 text-left hover:bg-subtle">
                  <ChevronDown size={14} className={`shrink-0 text-muted transition ${isOpen(i) ? "" : "-rotate-90"}`} />
                  {firstImg && (
                    <span className="grid h-8 w-10 shrink-0 place-items-center overflow-hidden rounded-control bg-subtle text-primary/30">
                      {item[firstImg.key] ? <img src={item[firstImg.key]} alt="" className="h-full w-full object-cover" /> : <ImageIcon size={14} />}
                    </span>
                  )}
                  <span className="truncate text-sm font-semibold">{(firstText && item[firstText.key]) || `${label[0].toUpperCase()}${label.slice(1)} ${i + 1}`}</span>
                  {hasErr(i) && <span className="rounded-full bg-danger-soft px-2 py-0.5 text-[10px] font-bold text-danger">Needs attention</span>}
                </button>
                <button type="button" aria-label="Move up" title="Move up" disabled={i === 0} onClick={() => move(i, -1)} className={iconBtn}><ChevronUp size={14} /></button>
                <button type="button" aria-label="Move down" title="Move down" disabled={i === value.length - 1} onClick={() => move(i, 1)} className={iconBtn}><ChevronDown size={14} /></button>
                <button type="button" aria-label="Duplicate" title="Duplicate" disabled={!!full} onClick={() => dup(i)} className={iconBtn}><Copy size={13} /></button>
                <button type="button" aria-label="Remove" title="Remove" onClick={() => remove(i)} className={`${iconBtn} hover:text-danger`}><Trash2 size={13} /></button>
              </div>
              {isOpen(i) && (
                <div className="border-t border-line p-3">
                  <FieldGroup fields={field.fields} data={item} onChange={(d) => set(i, d)} path={`${path}.${i}`} errors={errors} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {full && <p className="mt-2 text-[11px] text-muted">Maximum of {field.max} reached.</p>}
      <Err msg={errors[path]} />
    </div>
  );
}

export function FieldRenderer({ field, value, onChange, path, errors }) {
  const error = errors[path];
  if (field.type === "list") return <ListField field={field} value={value} onChange={onChange} path={path} errors={errors} />;
  if (field.type === "image") return <ImageField field={field} value={value} onChange={onChange} error={error} />;
  if (field.type === "number" && field.min != null && field.max != null) return <SliderField field={field} value={value} onChange={onChange} error={error} />;
  return <TextLike field={field} value={value} onChange={onChange} path={path} error={error} />;
}

/** Renders fields in a 2-column grid. `half` fields share a row; `group` starts a titled block. */
export default function FieldGroup({ fields, data, onChange, path = "", errors = {} }) {
  const out = [];
  let last;
  fields.forEach((f, i) => {
    if (f.group && f.group !== last) {
      out.push(<h4 key={`g-${f.group}`} className={`col-span-2 border-b border-line pb-1.5 text-[11px] font-bold uppercase tracking-widest text-primary ${i ? "mt-3" : ""}`}>{f.group}</h4>);
      last = f.group;
    }
    out.push(
      <div key={f.key} className={f.half ? "col-span-2 sm:col-span-1" : "col-span-2"}>
        <FieldRenderer field={f} value={data?.[f.key]} path={path ? `${path}.${f.key}` : f.key} errors={errors} onChange={(v) => onChange({ ...data, [f.key]: v })} />
      </div>
    );
  });
  return <div className="grid grid-cols-2 gap-x-4 gap-y-4">{out}</div>;
}
