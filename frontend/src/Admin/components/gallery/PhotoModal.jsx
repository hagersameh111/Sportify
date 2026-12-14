import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import { Field, Input, Select } from "../ui/Field";
import ImageUploadSlot from "../ImageUploadSlot";

/** `photo` present = edit mode, otherwise upload mode. */
export default function PhotoModal({ photo, categories, onSave, onClose }) {
  const edit = !!photo;
  const [f, setF] = useState(photo ?? { caption: "", category: categories[0] ?? "", date: "", uploadedBy: "", featured: false, image: null });
  const [tried, setTried] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const errors = { image: !f.image && "Choose a photo.", category: !f.category && "Select a category.", date: !f.date && "Pick a date." };
  const invalid = Object.values(errors).some(Boolean);
  const err = (k) => tried && errors[k] && <span className="mt-1 block text-[11px] text-danger">{errors[k]}</span>;

  return (
    <Modal title={edit ? "Edit Photo" : "Upload Photo"} onClose={onClose} width="max-w-md">
      <div className="space-y-4">
        <div>
          <ImageUploadSlot dashed overlay value={f.image} onChange={(_, url) => setF({ ...f, image: url })}
            label="Upload photo" hint="JPG, PNG, WEBP (Max 10MB)" className="h-28 w-full" />
          {err("image")}
        </div>
        <Field label="Caption"><Input placeholder="e.g: Describe the photo" value={f.caption} onChange={set("caption")} /></Field>
        <Field label="Category" required><Select options={categories} value={f.category} onChange={set("category")} />{err("category")}</Field>
        <Field label="Date" required><Input type="date" value={f.date} onChange={set("date")} />{err("date")}</Field>
        <Field label="Uploaded by"><Input placeholder="e.g: Admin" value={f.uploadedBy} onChange={set("uploadedBy")} /></Field>
        <Checkbox label="Feature this photo" checked={f.featured} onChange={(v) => setF({ ...f, featured: v })} />
      </div>
      <div className="mt-6 flex justify-end gap-3 border-t border-line pt-4">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="accent" onClick={() => (invalid ? setTried(true) : onSave(f))}>{edit ? "Save Changes" : "Add Photo"}</Button>
      </div>
    </Modal>
  );
}
