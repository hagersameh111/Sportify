const URL_RE = /^(\/|#|https?:\/\/|mailto:|tel:)\S*$/i;

/** Returns { "path.to.field": "message" }. Paths look like "links.0.url". */
export function validate(fields, data, path = "", out = {}) {
  for (const f of fields) {
    const v = data?.[f.key];
    const p = path ? `${path}.${f.key}` : f.key;
    if (f.type === "list") {
      const n = v?.length ?? 0;
      if (f.min && n < f.min) out[p] = `Add at least ${f.min} ${f.itemLabel ?? "item"}${f.min > 1 ? "s" : ""}.`;
      if (f.max && n > f.max) out[p] = `You can add up to ${f.max}.`;
      (v ?? []).forEach((item, i) => validate(f.fields, item, `${p}.${i}`, out));
      continue;
    }
    const empty = v === undefined || v === null || String(v).trim() === "";
    if (f.required && empty) { out[p] = `${f.label} is required.`; continue; }
    if (empty) continue;
    if (f.type === "url" && !URL_RE.test(String(v).trim())) out[p] = "Enter a valid link, e.g. /events, #section or https://…";
    if (f.type === "number") {
      const n = Number(v);
      if (Number.isNaN(n) || (f.min != null && n < f.min) || (f.max != null && n > f.max)) out[p] = `Enter a number from ${f.min ?? 0} to ${f.max ?? "…"}.`;
    }
  }
  return out;
}

export const blankValue = (f) => (f.type === "list" ? [] : f.type === "number" ? f.min ?? 0 : "");
export const blankItem = (fields) => Object.fromEntries(fields.map((f) => [f.key, blankValue(f)]));
