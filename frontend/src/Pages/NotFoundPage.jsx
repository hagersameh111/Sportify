import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-violet-600">404</p>
      <h1 className="text-3xl font-black text-zinc-900">Page not found</h1>
      <p className="max-w-md text-zinc-600">The page you’re looking for doesn’t exist or may have moved.</p>
      <Link to="/" className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-bold text-white">Back to home</Link>
    </main>
  );
}
