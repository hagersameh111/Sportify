import { useMemo, useState } from "react";
import { Star, Pencil, Trash2, ImageIcon } from "lucide-react";
import Button from "../components/ui/Button";
import PageHeader from "../components/PageHeader";
import PhotoModal from "../components/gallery/PhotoModal";
import CategoryModal from "../components/gallery/CategoryModal";
import { photos as seed, defaultCategories, formatDate } from "../data/gallery";

const Img = ({ src, className = "" }) =>
  src ? <img src={src} alt="" className={`object-cover ${className}`} />
      : <span className={`grid place-items-center bg-subtle text-primary/30 ${className}`}><ImageIcon size={40} /></span>;

export default function Gallery() {
  const [photos, setPhotos] = useState(seed);
  const [cats, setCats] = useState(defaultCategories);
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null); // "upload" | "category" | photo being edited

  const featured = photos.filter((p) => p.featured);
  const rows = useMemo(() => photos.filter((p) => filter === "all" || p.category === filter), [photos, filter]);
  const catNames = cats.map((c) => c.name);

  const savePhoto = (p) => {
    setPhotos(p.id ? photos.map((x) => (x.id === p.id ? p : x)) : [{ ...p, id: Date.now() }, ...photos]);
    setModal(null);
  };

  return (
    <>
      <PageHeader eyebrow="Media" title="Photo Gallery" subtitle={`${photos.length} Photos · ${featured.length} Featured`}
        actions={<Button variant="accent" size="lg" onClick={() => setModal("upload")}>+ Upload Photo</Button>} />

      {!!featured.length && (
        <>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold"><Star size={14} className="text-accent" /> Featured Photos</h2>
          <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            {featured.map((p) => (
              <figure key={p.id} className="relative h-32 overflow-hidden rounded-card">
                <Img src={p.image} className="h-full w-full" />
                <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded bg-surface text-accent"><Star size={14} className="fill-current" /></span>
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-dark/85 to-transparent p-2.5 pt-8 text-xs font-medium text-dark-fg">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {[{ name: "All Photos", key: "all" }, ...cats.map((c) => ({ name: c.name, key: c.name, hidden: c.hidden }))].map((c) => (
          <button key={c.key} onClick={() => setFilter(c.key)}
            className={`rounded-control px-4 py-2 text-sm transition ${filter === c.key ? "bg-tertiary font-semibold text-tertiary-fg" : "bg-subtle text-muted hover:text-ink"} ${c.hidden ? "opacity-50" : ""}`}
            title={c.hidden ? "Hidden from the public site" : undefined}>{c.name}</button>
        ))}
        <button onClick={() => setModal("category")} className="rounded-control border border-dashed border-tertiary px-4 py-2 text-xs font-semibold text-tertiary">+ Add Category</button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {rows.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-card border border-line bg-surface">
            <Img src={p.image} className="h-44 w-full" />
            <div className="p-4">
              <h3 className="line-clamp-2 min-h-10 text-sm font-bold">{p.caption || "Untitled"}</h3>
              <div className="mt-3 flex items-center gap-2 text-xs text-muted">
                <span className="rounded-control bg-subtle px-2 py-1 font-semibold text-ink">{p.category}</span>
                <span className="flex-1">{formatDate(p.date)}</span>
                <button aria-label="Edit photo" onClick={() => setModal(p)} className="p-1 hover:text-ink"><Pencil size={14} /></button>
                <button aria-label="Delete photo" onClick={() => setPhotos(photos.filter((x) => x.id !== p.id))} className="p-1 text-danger/70 hover:text-danger"><Trash2 size={14} /></button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!rows.length && <p className="rounded-card bg-subtle py-12 text-center text-muted">No photos in this category yet.</p>}

      {modal === "upload" && <PhotoModal categories={catNames} onSave={savePhoto} onClose={() => setModal(null)} />}
      {modal && typeof modal === "object" && <PhotoModal photo={modal} categories={catNames} onSave={savePhoto} onClose={() => setModal(null)} />}
      {modal === "category" && (
        <CategoryModal existing={catNames} onClose={() => setModal(null)} onSave={(c) => { setCats([...cats, c]); setModal(null); }} />
      )}
    </>
  );
}
