import { useState } from "react";
import { Link } from "react-router-dom";
import { Twitter, Instagram, Facebook, Youtube, Globe } from "lucide-react";
import { useHomeSection } from "../../../../lib/homeContent";
import { brand } from "../../../../Admin/config/brand";

const icons = { twitter: Twitter, x: Twitter, instagram: Instagram, facebook: Facebook, youtube: Youtube };

export default function SiteFooter() {
  const { visible, content: c } = useHomeSection("footer");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  if (!visible) return null;
  const submit = (e) => { e.preventDefault(); if (/\S+@\S+\.\S+/.test(email)) setDone(true); };
  return (
    <footer className="bg-dark text-dark-fg">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <p className="bg-brand-gradient bg-clip-text text-2xl font-black italic text-transparent">{brand.name}</p>
          <p className="mt-4 text-sm text-dark-fg/70">{c.description}</p>
          <div className="mt-5 flex gap-4">
            {c.socials.map((s, i) => { const Icon = icons[s.platform.toLowerCase()] ?? Globe; return <a key={i} href={s.url} aria-label={s.platform} className="text-dark-fg/80 hover:text-dark-fg"><Icon size={18} /></a>; })}
          </div>
        </div>
        {c.columns.map((col) => (
          <div key={col.title}>
            <p className="mb-5 text-sm font-bold uppercase tracking-widest">{col.title}</p>
            <ul className="space-y-3 text-sm text-dark-fg/80">{col.links.map((l) => <li key={l.label}><Link to={l.url} className="hover:text-dark-fg">{l.label}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <p className="mb-5 text-sm font-bold uppercase tracking-widest">{c.newsletterTitle}</p>
          <p className="mb-4 text-sm text-dark-fg/80">{c.newsletterText}</p>
          {done ? <p role="status" className="text-sm text-secondary">Thanks — you're on the list.</p> : (
            <form onSubmit={submit} className="flex">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.newsletterPlaceholder} aria-label="Email address"
                className="min-w-0 flex-1 bg-dark-fg/10 px-3 py-3 text-xs uppercase placeholder:text-dark-fg/40 focus:outline-none" />
              <button className="bg-secondary px-4 text-xs font-bold uppercase text-secondary-fg">{c.newsletterButton}</button>
            </form>
          )}
        </div>
      </div>
      <p className="border-t border-dark-fg/10 py-6 text-center font-mono text-xs uppercase tracking-widest text-dark-fg/70">{c.copyright}</p>
    </footer>
  );
}
