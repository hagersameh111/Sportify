import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { adminApi } from "./adminApi";

export default function AdminGuard() {
  const location = useLocation();
  const [state, setState] = useState("checking");

  useEffect(() => {
    let active = true;
    adminApi.current()
      .then(() => active && setState("signed-in"))
      .catch(() => active && setState("signed-out"));
    return () => { active = false; };
  }, []);

  if (state === "checking") {
    return <div className="grid min-h-screen place-items-center text-sm text-zinc-500">Checking admin session…</div>;
  }

  if (state === "signed-out") {
    const next = `${location.pathname}${location.search}`;
    return <Navigate to={`/admin/login?next=${encodeURIComponent(next)}`} replace />;
  }

  return <Outlet />;
}
