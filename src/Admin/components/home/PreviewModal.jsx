import { useState } from "react";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import Modal from "../ui/Modal";
import HomePreview from "./HomePreview";

const devices = [["desktop", Monitor, "w-full"], ["tablet", Tablet, "max-w-xl"], ["mobile", Smartphone, "max-w-xs"]];

/** Full-page preview of the currently saved homepage. */
export default function PreviewModal({ sections, onClose }) {
  const [device, setDevice] = useState("desktop");
  return (
    <Modal title="Homepage preview" onClose={onClose} width="max-w-6xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs text-muted">This is how the homepage looks with your saved settings. Hidden sections are not shown.</p>
        <div className="flex overflow-hidden rounded-control border border-line">
          {devices.map(([d, Icon]) => (
            <button key={d} aria-label={`${d} preview`} aria-pressed={device === d} onClick={() => setDevice(d)}
              className={`p-2.5 ${device === d ? "bg-primary text-primary-fg" : "bg-surface text-muted"}`}><Icon size={15} /></button>
          ))}
        </div>
      </div>
      <div className="rounded-card bg-subtle p-4">
        <div className={`mx-auto overflow-hidden rounded-card border border-line shadow-sm ${devices.find((x) => x[0] === device)[2]}`}>
          <HomePreview sections={sections} layout={device} />
        </div>
      </div>
    </Modal>
  );
}
