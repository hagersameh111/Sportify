export default function Checkbox({ label, checked, onChange, className = "" }) {
  return (
    <label className={`flex cursor-pointer items-center gap-2.5 text-sm ${className}`}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 rounded-sm accent-primary" />
      {label}
    </label>
  );
}
