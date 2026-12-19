export default function TourShell({ children }) {
  return (
    <div className="min-h-screen bg-subtle font-sans text-ink">
      <main>{children}</main>
    </div>
  );
}
