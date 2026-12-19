import { useEffect, useRef, useState } from "react";
import { X, Monitor, Tablet, Smartphone, EyeOff } from "lucide-react";
import Button from "../ui/Button";
import Switch from "../ui/Switch";
import FieldGroup from "./FieldRenderer";
import HomePreview from "./HomePreview";
import { validate } from "./validate";
import { defaultHome } from "../../../lib/homeContent";

const devices = [["desktop", Monitor, "w-full"], ["tablet", Tablet, "max-w-xl"], ["mobile", Smartphone, "max-w-xs"]];

/** Edit one section: form on the left, live preview on the right, pinned Save/Cancel bar. onSave(content, visible). */
export default function SectionEditor({ section, value, onSave, onClose }) {
  const [draft, setDraft] = useState(() => structuredClone(value.content));
  const [visible, setVisible] = useState(value.visible);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const [device, setDevice] = useState("tablet");
  const [tab, setTab] = useState("edit"); // small screens: edit | preview
  const formRef = useRef(null);
  const Icon = section.icon;
  const dirty = JSON.stringify(draft) !== JSON.stringify(value.content) || visible !== value.visible;
  const errCount = Object.keys(errors).length;

  const change = (next) => { setDraft(next); if (tried) setErrors(validate(section.fields, next)); };
  const jumpToError = () => setTimeout(() => formRef.current?.querySelector("[data-error]")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  const save = () => {
    const e = validate(section.fields, draft);
    setErrors(e); setTried(true);
    if (Object.keys(e).length) { setTab("edit"); return jumpToError(); }
    onSave(draft, visible);
  };
  const requestClose = () => (dirty ? setConfirmClose(true) : onClose());

  // Esc closes (asks first if there are unsaved changes), Ctrl/Cmd+S saves
  const latest = useRef({});
  latest.current = { save, requestClose, confirmClose, dirty };
  useEffect(() => {
    const onKey = (e) => {
      const l = latest.current;
      if (e.key === "Escape") { l.confirmClose ? setConfirmClose(false) : l.requestClose(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); if (l.dirty) l.save(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/50 p-2 sm:p-4" onClick={requestClose}>
      <div role="dialog" aria-modal="true" aria-label={`Edit ${section.name}`} onClick={(e) => e.stopPropagation()}
        className="flex h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-card bg-surface shadow-xl">

        <header className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-control bg-subtle text-primary"><Icon size={17} /></span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-bold">{section.name}</h2>
            <p className="truncate text-xs text-muted">{section.description}</p>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
            <Switch checked={visible} onChange={setVisible} label="Visible on homepage" />
            <span className={visible ? "text-success" : "text-muted"}>{visible ? "Visible on homepage" : "Hidden"}</span>
          </label>
          <button aria-label="Close" onClick={requestClose} className="rounded-control bg-subtle p-2 text-muted hover:text-ink"><X size={16} /></button>
        </header>

        <div className="flex border-b border-line lg:hidden" role="tablist">
          {["edit", "preview"].map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`flex-1 py-2.5 text-xs font-semibold capitalize ${tab === t ? "border-b-2 border-primary text-primary" : "text-muted"}`}>{t === "edit" ? "Edit content" : "Preview"}</button>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-2">
          <div ref={formRef} className={`min-h-0 overflow-y-auto p-5 ${tab === "edit" ? "block" : "hidden lg:block"}`}>
            <FieldGroup fields={section.fields} data={draft} onChange={change} errors={errors} />
          </div>

          <div className={`min-h-0 flex-col overflow-y-auto border-l border-line bg-subtle p-4 ${tab === "preview" ? "flex" : "hidden lg:flex"}`}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">Live preview · publishes when you save</p>
              <div className="flex overflow-hidden rounded-control border border-line bg-surface">
                {devices.map(([d, DIcon]) => (
                  <button key={d} aria-label={`${d} preview`} aria-pressed={device === d} onClick={() => setDevice(d)}
                    className={`p-2 ${device === d ? "bg-primary text-primary-fg" : "text-muted hover:text-ink"}`}><DIcon size={14} /></button>
                ))}
              </div>
            </div>
            {!visible && (
              <p className="mb-3 flex items-center gap-2 rounded-control bg-warning-soft px-3 py-2 text-xs font-medium text-warning"><EyeOff size={14} /> Hidden — this section won't appear on the homepage.</p>
            )}
            <div className={`mx-auto overflow-hidden rounded-card border border-line shadow-sm ${devices.find((x) => x[0] === device)[2]} ${visible ? "" : "opacity-50"}`}>
              <HomePreview sections={{ [section.id]: { visible: true, content: draft } }} only={section.id} layout={device} />
            </div>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-5 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" variant="ghost" className="text-danger" onClick={() => change(structuredClone(defaultHome[section.id].content))}>Reset to default</Button>
            {tried && errCount > 0 && (
              <button type="button" role="alert" onClick={jumpToError} className="text-xs font-semibold text-danger underline">
                {errCount} {errCount > 1 ? "fields need" : "field needs"} attention — show me
              </button>
            )}
          </div>
          {confirmClose ? (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="font-medium">Discard unsaved changes?</span>
              <Button variant="ghost" className="bg-subtle" onClick={() => setConfirmClose(false)}>Keep editing</Button>
              <Button className="bg-danger" onClick={onClose}>Discard</Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="hidden text-[11px] text-muted sm:block">{dirty ? "Unsaved changes" : "No changes yet"} · Ctrl/⌘ + S</span>
              <Button variant="ghost" className="bg-subtle" onClick={requestClose}>Cancel</Button>
              <Button variant="accent" disabled={!dirty} onClick={save}>Save changes</Button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}
