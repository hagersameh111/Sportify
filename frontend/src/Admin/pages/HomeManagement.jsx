import { useState } from "react";
import { Eye, RotateCcw, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import { useToast } from "../components/ui/Toast";
import PageHeader from "../components/PageHeader";
import SectionCard from "../components/home/SectionCard";
import SectionEditor from "../components/home/SectionEditor";
import PreviewModal from "../components/home/PreviewModal";
import { homeSchema } from "../data/homeSchema";
import { useHomeContent, homeActions } from "../../lib/homeContent";

const STORAGE_FULL = "Couldn't save — browser storage is full. Use smaller images or paste image URLs.";

export default function HomeManagement() {
  const { sections } = useHomeContent();
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, show] = useToast();

  const visibleCount = homeSchema.filter((s) => sections[s.id].visible).length;

  const toggle = (s, v) =>
    homeActions.setVisible(s.id, v) ? show(`${s.name} is now ${v ? "visible" : "hidden"} on the homepage.`) : show(STORAGE_FULL, "danger");
  const save = (s, content, visible) => {
    if (homeActions.saveSection(s.id, { content, visible })) { setEditing(null); show(`${s.name} saved. The homepage is updated.`); return true; }
    show(STORAGE_FULL, "danger"); return false;
  };
  const resetAll = () => {
    setConfirmReset(false);
    homeActions.resetAll() ? show("Homepage restored to the default content.") : show(STORAGE_FULL, "danger");
  };
  const editingSection = homeSchema.find((s) => s.id === editing);

  return (
    <>
      <PageHeader eyebrow="Website" title="Home Page" subtitle="Control which sections appear on the homepage and what they say"
        actions={<>
          <Button variant="ghost" className="text-danger" onClick={() => setConfirmReset(true)}><RotateCcw size={14} /> Reset all</Button>
          <Link to="/" target="_blank"><Button variant="outline"><ExternalLink size={14} /> Open site</Button></Link>
          <Button variant="accent" onClick={() => setPreview(true)}><Eye size={14} /> Preview homepage</Button>
        </>} />

      <div className="mb-6 grid grid-cols-3 gap-4">
        {[["Sections", homeSchema.length, "bg-subtle text-primary"], ["Visible", visibleCount, "bg-success-soft text-success"], ["Hidden", homeSchema.length - visibleCount, "bg-warning-soft text-warning"]].map(([l, v, c]) => (
          <div key={l} className={`rounded-card border border-line p-4 ${c}`}><p className="text-xs text-muted">{l}</p><p className="text-2xl font-bold">{v}</p></div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {homeSchema.map((s) => (
          <SectionCard key={s.id} section={s} state={sections[s.id]} onToggle={(v) => toggle(s, v)} onEdit={() => setEditing(s.id)} />
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">Changes are saved in this browser for now. The public homepage reads the same saved content, so updates appear as soon as you save.</p>

      {editingSection && (
        <SectionEditor key={editingSection.id} section={editingSection} value={sections[editingSection.id]}
          onSave={(content, visible) => save(editingSection, content, visible)} onClose={() => setEditing(null)} />
      )}
      {preview && <PreviewModal sections={sections} onClose={() => setPreview(false)} />}
      {confirmReset && (
        <ConfirmDialog danger title="Reset the whole homepage?" confirmLabel="Reset everything"
          message="All edited text, images and visibility settings return to the defaults. This can't be undone."
          onConfirm={resetAll} onCancel={() => setConfirmReset(false)} />
      )}
      {toast}
    </>
  );
}
