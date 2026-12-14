import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({ title, message, confirmLabel = "Confirm", danger, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel} width="max-w-sm">
      <p className="text-sm text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="ghost" className="bg-subtle" onClick={onCancel}>Cancel</Button>
        <Button variant={danger ? "primary" : "accent"} className={danger ? "bg-danger" : ""} onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
