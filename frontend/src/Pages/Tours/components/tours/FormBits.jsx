// Small form primitives for the public booking form (theme tokens only).
const control = "w-full rounded-control border border-line bg-surface px-4 py-3 text-sm placeholder:text-placeholder focus:border-primary focus:outline-none aria-invalid:border-danger";

// Wraps a single control with its label (so clicking the label focuses it).
export function TextField({ label, required, error, className, ...p }) {
  return (
    <div className={className}>
      <label className="block">
        <span className="mb-1.5 block text-sm">{label}{required && <span className="text-danger"> *</span>}</span>
        <input className={control} aria-invalid={!!error} {...p} />
      </label>
      {error && <p role="alert" className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

export function SelectField({ label, required, error, options, placeholder, className, ...p }) {
  return (
    <div className={className}>
      <label className="block">
        <span className="mb-1.5 block text-sm">{label}{required && <span className="text-danger"> *</span>}</span>
        <select className={control} aria-invalid={!!error} {...p}>
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      {error && <p role="alert" className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

export const TextArea = (p) => <textarea rows={4} className={control} {...p} />;

/** Radio / checkbox group. type="radio" | "checkbox". */
export function Choice({ legend, required, error, type, name, options, value, onChange }) {
  const isChecked = (o) => (type === "radio" ? value === o : value.includes(o));
  const toggle = (o) => onChange(type === "radio" ? o : value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
  return (
    <fieldset>
      <legend className="mb-2 text-sm">{legend}{required && <span className="text-danger"> *</span>}</legend>
      <div className="flex flex-wrap gap-x-8 gap-y-2">
        {options.map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input type={type} name={name} checked={isChecked(o)} onChange={() => toggle(o)} className="h-4 w-4 accent-primary" />{o}
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-1 text-xs text-danger">{error}</p>}
    </fieldset>
  );
}
