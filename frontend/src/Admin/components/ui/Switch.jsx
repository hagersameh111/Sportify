export default function Switch({ checked, onChange, label, disabled, className = "" }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed disabled:opacity-50 ${checked ? "bg-primary" : "bg-line"} ${className}`}>
      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-surface shadow transition ${checked ? "translate-x-5" : ""}`} />
    </button>
  );
}
