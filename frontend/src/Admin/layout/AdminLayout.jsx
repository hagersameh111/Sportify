import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { LayoutGrid, Home, CalendarDays, ShoppingBag, Image, Users, Search, Bell, Eye, LogOut } from "lucide-react";
import { brand } from "../config/brand";
import { adminApi } from "../auth/adminApi";

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutGrid, end: true },
  { to: "/admin/home", label: "Home Page", icon: Home },
  { to: "/admin/events", label: "Events", icon: CalendarDays },
  { to: "/admin/marketplace", label: "Marketplace", icon: ShoppingBag },
  { to: "/admin/gallery", label: "Gallery", icon: Image },
  { to: "/admin/teams", label: "Teams", icon: Users },
];

function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col bg-primary text-primary-fg">
      <div className="border-b border-primary-fg/10 px-5 py-6">
        {brand.logo
          ? <img src={brand.logo} alt={brand.name} className="h-8" />
          : <p className="text-2xl font-black italic tracking-tight">{brand.name}</p>}
        <p className="mt-1 text-[10px] uppercase tracking-widest text-primary-fg/60">{brand.platform}</p>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {nav.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to} to={to} end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-control px-3 py-2.5 text-sm transition ${
                isActive ? "bg-primary-fg/15 font-semibold" : "text-primary-fg/75 hover:bg-primary-fg/10"
              }`}
          >
            <Icon size={18} /> <span className="flex-1">{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-3 border-t border-primary-fg/10 p-5">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-accent text-xs font-bold text-accent-fg">AD</div>
        <div className="text-xs"><p className="font-semibold">Admin</p><p className="text-primary-fg/60">{brand.name} Platform</p></div>
      </div>
    </aside>
  );
}

function Topbar() {
  const navigate = useNavigate();
  const now = new Date();

  async function handleLogout() {
    try {
      await adminApi.logout();
    } finally {
      navigate("/admin/login", { replace: true });
    }
  }

  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-8 py-4">
      <div>
        <p className="font-semibold text-primary">{now.toLocaleDateString("en-GB", { weekday: "long" })}</p>
        <p className="text-xs text-muted">{now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</p>
      </div>
      <div className="flex w-64 items-center gap-2 rounded-control bg-subtle px-3 py-2.5 text-sm text-placeholder">
        <Search size={16} /><input placeholder="Search" className="w-full bg-transparent outline-none placeholder:text-placeholder" />
      </div>
      <div className="flex items-center gap-5">
        <button aria-label="Notifications" className="rounded-control bg-subtle p-2.5 text-primary"><Bell size={16} /></button>
        <Link to="/" className="flex items-center gap-2 text-xs font-semibold text-tertiary"><Eye size={14} /> View Public Site</Link>
        <button onClick={handleLogout} className="flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-red-600" aria-label="Sign out">
          <LogOut size={15} /> Sign out
        </button>
      </div>
    </header>
  );
}

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-canvas font-sans text-ink">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="p-8"><Outlet /></main>
      </div>
    </div>
  );
}
