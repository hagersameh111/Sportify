import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { brand } from "../../Admin/config/brand";

// The navigation bar is NOT managed from the admin. Keep these in sync with your main site Navbar,
// or swap this component for your existing one in Pages/Tours/TourShell.jsx.
const c = {
  links: [{ label: "Home", url: "/" }, { label: "Events", url: "/events" }, { label: "Teams", url: "/teams" }, { label: "Tours", url: "/tours" }, { label: "Training", url: "/training" }, { label: "Community", url: "/community" }],
  loginLabel: "Log In", loginUrl: "/signin", joinLabel: "Join Now", joinUrl: "/signup",
};

export default function SiteNavbar() {
  const [open, setOpen] = useState(false);
  const link = ({ isActive }) =>
    `border-b-2 py-1 text-sm uppercase tracking-wide transition ${isActive ? "border-primary font-medium text-primary" : "border-transparent text-ink/80 hover:text-primary"}`;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="bg-brand-gradient bg-clip-text text-2xl font-black italic tracking-tight text-transparent">{brand.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {c.links.map((l) => <NavLink key={l.url + l.label} to={l.url} end={l.url === "/"} className={link}>{l.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-5 md:flex">
          {c.loginLabel && <Link to={c.loginUrl || "/signin"} className="text-sm font-semibold">{c.loginLabel}</Link>}
          {c.joinLabel && <Link to={c.joinUrl || "/signup"} className="rounded-control bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-primary-fg hover:opacity-90">{c.joinLabel}</Link>}
        </div>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-line px-6 py-3 md:hidden">
          {c.links.map((l) => <NavLink key={l.url + l.label} to={l.url} end={l.url === "/"} onClick={() => setOpen(false)} className={link}>{l.label}</NavLink>)}
          {c.joinLabel && <Link to={c.joinUrl || "/signup"} className="mt-2 rounded-control bg-primary px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-primary-fg">{c.joinLabel}</Link>}
        </nav>
      )}
    </header>
  );
}
