import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import { Field, Input, Textarea } from "../ui/Field";

export default function CategoryModal({ existing, onSave, onClose }) {
  const [f, setF] = useState({ name: "", description: "", hidden: false });
  const name = f.name.trim();
  const dupe = existing.some((c) => c.toLowerCase() === name.toLowerCase());

  return (
    <Modal title="Add New Category" onClose={onClose} width="max-w-md">
      <div className="space-y-4">
        <Field label="Category Name" required>
          <Input autoFocus placeholder="e.g: Marathons" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          {dupe && <span className="mt-1 block text-[11px] text-danger">This category already exists.</span>}
        </Field>
        <Field label="Description"><Textarea rows={3} placeholder="Describe the new category…" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
        <Checkbox label="Hide the category" checked={f.hidden} onChange={(v) => setF({ ...f, hidden: v })} />
      </div>
      <div className="mt-6 flex justify-end gap-3 border-t border-line pt-4">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="accent" disabled={!name || dupe} onClick={() => onSave({ ...f, name })}>Add Category</Button>
      </div>
    </Modal>
  );
}
