import { ImageIcon, Menu } from "lucide-react";
import { homeSchema } from "../../data/homeSchema";
import { events as mockEvents } from "../../data/mock";
import { useTeams } from "../../data/teamsStore";
import { brand } from "../../config/brand";
import { initials } from "../../data/teams";

// Static class maps (no responsive breakpoints: the preview reacts to `layout`, not the browser width)
const g3 = { desktop: "grid-cols-3", tablet: "grid-cols-2", mobile: "grid-cols-1" };
const g4 = { desktop: "grid-cols-4", tablet: "grid-cols-2", mobile: "grid-cols-2" };

const Pic = ({ src, className = "" }) =>
  src ? <img src={src} alt="" className={`object-cover ${className}`} />
      : <span className={`grid place-items-center bg-subtle text-primary/25 ${className}`}><ImageIcon size={22} /></span>;

const Gradient = ({ children }) => <span className="bg-brand-gradient bg-clip-text text-transparent">{children}</span>;

function Heading({ c }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {c.eyebrow && <p className="mb-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-tertiary">{c.eyebrow}</p>}
        <h2 className="text-2xl font-black uppercase italic leading-none tracking-tight">{c.title} {c.highlight && <Gradient>{c.highlight}</Gradient>}</h2>
        {c.subtitle && <p className="mt-2 max-w-sm text-[11px] italic text-muted">{c.subtitle}</p>}
      </div>
      {c.linkLabel && <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest underline underline-offset-4">{c.linkLabel}</span>}
    </div>
  );
}

const Section = ({ className = "", children }) => <section className={`px-5 py-8 ${className}`}>{children}</section>;

function Navbar({ c, layout }) {
  return (
    <header className="flex items-center justify-between border-b border-line px-5 py-3">
      <b className="font-black italic text-primary">{brand.name}</b>
      {layout !== "mobile" ? (
        <nav className="flex gap-4 text-[10px] uppercase text-muted">{c.links.map((l, i) => <span key={i} className={i === 0 ? "border-b-2 border-primary font-semibold text-primary" : ""}>{l.label}</span>)}</nav>
      ) : null}
      <div className="flex items-center gap-3 text-[10px] font-semibold">
        {layout !== "mobile" && c.loginLabel && <span>{c.loginLabel}</span>}
        {c.joinLabel && <span className="rounded-control bg-primary px-3 py-1.5 uppercase text-primary-fg">{c.joinLabel}</span>}
        {layout === "mobile" && <Menu size={16} />}
      </div>
    </header>
  );
}

const Hero = ({ c }) => (
  <section className="relative grid h-44 place-items-center overflow-hidden bg-dark px-6 text-center text-dark-fg">
    {c.image && <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
    <span className="absolute inset-0 bg-primary/70" />
    <div className="relative max-w-lg">
      <h1 className="text-2xl font-black uppercase italic leading-tight">{c.title}</h1>
      {c.subtitle && <p className="mt-2 text-xs opacity-80">{c.subtitle}</p>}
    </div>
  </section>
);

function Events({ c, layout }) {
  const n = Math.min(Number(c.count) || 0, 12);
  return (
    <Section className="bg-subtle/60">
      <Heading c={c} />
      <div className={`grid gap-3 ${g3[layout]}`}>
        {Array.from({ length: n }, (_, i) => mockEvents[i % mockEvents.length]).map((e, i) => (
          <article key={i} className="overflow-hidden rounded-card border border-line bg-surface">
            <div className="relative"><Pic className="h-16 w-full" /><span className="absolute right-2 top-2 bg-secondary px-1.5 py-0.5 text-[8px] font-bold text-secondary-fg">JUN 06</span></div>
            <div className="p-3">
              <p className="font-mono text-[8px] uppercase text-tertiary">{e.city}</p>
              <p className="text-xs font-black uppercase italic">{e.title}</p>
              <p className="mt-2 flex justify-between text-[9px]"><span>{e.registered} Registered</span><b className="uppercase text-secondary">Register now</b></p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Squads({ c, layout }) {
  const teams = useTeams();
  const n = Math.min(Number(c.count) || 0, 12);
  return (
    <Section>
      <Heading c={c} />
      {teams.length ? (
        <div className={`grid gap-3 ${g4[layout]}`}>
          {Array.from({ length: n }, (_, i) => teams[i % teams.length]).map((t, i) => (
            <article key={i} className="rounded-card bg-dark p-3 text-dark-fg">
              <span className="mb-4 grid h-8 w-8 place-items-center rounded-control bg-dark-fg/10 text-[10px] font-bold">{initials(t.name)}</span>
              <p className="text-[11px] font-black uppercase italic leading-tight">{t.name}</p>
              <p className="mt-2 font-mono text-[9px] uppercase text-secondary">{t.members} members</p>
            </article>
          ))}
        </div>
      ) : <p className="text-xs text-muted">No teams yet.</p>}
    </Section>
  );
}

function Gallery({ c, layout }) {
  const imgs = c.images.length ? c.images.map((i) => i.image) : [null, null, null, null];
  return (
    <Section className="bg-subtle/60">
      <Heading c={c} />
      <div className={`grid gap-2 ${g4[layout]}`}>{imgs.map((src, i) => <Pic key={i} src={src} className="h-20 w-full rounded-card" />)}</div>
      {!c.images.length && <p className="mt-2 text-[10px] text-muted">No custom photos — the original homepage photos are used.</p>}
    </Section>
  );
}

const Brands = ({ c }) => (
  <Section>
    {c.items.length ? (
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {c.items.map((b, i) => (b.logo ? <img key={i} src={b.logo} alt={b.name} className="h-6 object-contain" /> : <b key={i} className="text-sm font-black italic text-muted">{b.name}</b>))}
      </div>
    ) : <p className="text-center text-xs text-muted">No brands added.</p>}
  </Section>
);

const Cta = ({ c }) => (
  <Section className="text-center">
    <h2 className="mx-auto max-w-md text-3xl font-black uppercase italic leading-tight">{c.title} {c.highlight && <Gradient>{c.highlight}</Gradient>}</h2>
    <div className="mt-5 flex flex-wrap justify-center gap-3 text-[10px] font-bold uppercase tracking-widest">
      {c.primaryLabel && <span className="rounded-control bg-brand-gradient px-5 py-3 text-primary-fg">{c.primaryLabel}</span>}
      {c.secondaryLabel && <span className="rounded-control bg-dark px-5 py-3 text-dark-fg">{c.secondaryLabel}</span>}
    </div>
  </Section>
);

const Footer = ({ c, layout }) => (
  <footer className="bg-dark px-5 py-8 text-dark-fg">
    <div className={`grid gap-6 ${layout === "mobile" ? "grid-cols-1" : "grid-cols-4"}`}>
      <div><b className="font-black italic">{brand.name}</b><p className="mt-2 text-[10px] text-dark-fg/60">{c.description}</p>
        <p className="mt-3 flex flex-wrap gap-2 text-[9px] text-dark-fg/70">{c.socials.map((s, i) => <span key={i}>{s.platform}</span>)}</p></div>
      {c.columns.map((col, i) => (
        <div key={i}><p className="mb-2 text-[10px] font-bold uppercase">{col.title}</p>
          <ul className="space-y-1 text-[10px] text-dark-fg/70">{col.links.map((l, j) => <li key={j}>{l.label}</li>)}</ul></div>
      ))}
      <div><p className="mb-1 text-[10px] font-bold uppercase">{c.newsletterTitle}</p><p className="mb-2 text-[10px] text-dark-fg/60">{c.newsletterText}</p>
        <div className="flex text-[10px]"><span className="flex-1 border border-dark-fg/20 px-2 py-1.5 uppercase text-dark-fg/40">{c.newsletterPlaceholder}</span><span className="bg-secondary px-3 py-1.5 font-bold uppercase text-secondary-fg">{c.newsletterButton}</span></div></div>
    </div>
    <p className="mt-6 border-t border-dark-fg/10 pt-4 text-center font-mono text-[9px] uppercase text-dark-fg/50">{c.copyright}</p>
  </footer>
);

const renderers = { navbar: Navbar, hero: Hero, events: Events, squads: Squads, gallery: Gallery, brands: Brands, cta: Cta, footer: Footer };

/** Renders homepage sections from `sections` ({id:{visible,content}}). `only` shows a single section. Hidden sections are skipped. */
export default function HomePreview({ sections, only, layout = "desktop" }) {
  const ids = homeSchema.map((s) => s.id).filter((id) => (only ? id === only : sections[id]?.visible));
  return (
    <div className="bg-surface font-sans text-ink">
      {ids.map((id) => { const R = renderers[id]; return <R key={id} c={sections[id].content} layout={layout} />; })}
      {!ids.length && <p className="py-16 text-center text-sm text-muted">All sections are hidden.</p>}
    </div>
  );
}
