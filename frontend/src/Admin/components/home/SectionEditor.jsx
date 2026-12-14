import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import FieldGroup from "./FieldRenderer";
import HomePreview from "./HomePreview";
import { validate } from "./validate";
import { defaultHome } from "../../../lib/homeContent";

/** Edit one section with a live preview. onSave(content) must return true when saved. */
export default function SectionEditor({ section, value, onSave, onClose }) {
  const [draft, setDraft] = useState(() => structuredClone(value.content));
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(value.content);
  const errCount = Object.keys(errors).length;

  const change = (next) => {
    setDraft(next);
    if (tried) setErrors(validate(section.fields, next));
  };
  const save = () => {
    const e = validate(section.fields, draft);
    setErrors(e); setTried(true);
    if (!Object.keys(e).length) onSave(draft);
  };
  const requestClose = () => (dirty ? setConfirmClose(true) : onClose());

  return (
    <Modal title={`Edit: ${section.name}`} onClose={requestClose} width="max-w-6xl">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <FieldGroup fields={section.fields} data={draft} onChange={change} errors={errors} />
        </div>
        <div className="self-start lg:sticky lg:top-0">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-muted">Live preview · not published until you save</p>
          <div className="max-h-[70vh] overflow-auto rounded-card border border-line"><HomePreview sections={{ [section.id]: { visible: true, content: draft } }} only={section.id} layout="tablet" /></div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="text-danger" onClick={() => change(structuredClone(defaultHome[section.id].content))}>Reset to default</Button>
          {tried && errCount > 0 && <span role="alert" className="text-xs font-semibold text-danger">Fix {errCount} {errCount > 1 ? "errors" : "error"} to save.</span>}
        </div>
        {confirmClose ? (
          <div className="flex items-center gap-3 text-sm">
            <span className="font-medium">Discard unsaved changes?</span>
            <Button variant="ghost" className="bg-subtle" onClick={() => setConfirmClose(false)}>Keep editing</Button>
            <Button className="bg-danger" onClick={onClose}>Discard</Button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Button variant="ghost" className="bg-subtle" onClick={requestClose}>Cancel</Button>
            <Button variant="accent" disabled={!dirty} onClick={save}>Save changes</Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
