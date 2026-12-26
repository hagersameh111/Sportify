import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { brand } from "../config/brand";
import { adminApi } from "../auth/adminApi";

function safeAdminNext(value) {
  return value?.startsWith("/admin") && !value.startsWith("//") ? value : "/admin";
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(event.currentTarget);

    try {
      await adminApi.login({
        email: form.get("email"),
        password: form.get("password"),
      });
      navigate(safeAdminNext(params.get("next")), { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-zinc-50 px-5 py-10">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <header className="mb-8 text-center">
          {brand.logo
            ? <img src={brand.logo} alt={brand.name} className="mx-auto mb-5 h-10" />
            : <p className="mb-5 text-3xl font-black italic text-violet-700">{brand.name}</p>}
          <h1 className="text-2xl font-bold text-zinc-900">Admin sign in</h1>
          <p className="mt-2 text-sm text-zinc-500">Sign in to manage Sportify events.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-semibold text-zinc-700">Email</label>
            <input id="admin-email" name="email" type="email" autoComplete="username" required
              className="h-11 w-full rounded-lg border border-zinc-300 px-3 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100" />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold text-zinc-700">Password</label>
            <input id="admin-password" name="password" type="password" autoComplete="current-password" required
              className="h-11 w-full rounded-lg border border-zinc-300 px-3 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100" />
          </div>

          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={submitting}
            className="h-11 w-full rounded-lg bg-violet-700 font-semibold text-white hover:bg-violet-800 disabled:cursor-wait disabled:opacity-60">
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
