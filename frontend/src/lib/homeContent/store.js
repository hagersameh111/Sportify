import { useSyncExternalStore } from "react";
import { defaultHome, SCHEMA_VERSION } from "./defaults";

const KEY = "homeContent:v1";

/**
 * Persistence layer. Today: localStorage. To go live, replace load/save with API calls
 * (e.g. GET/PUT /api/home) — the store, hooks and UI don't need to change.
 */
export const homeRepository = {
  load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } },
  save(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; } },
};

const build = (saved) => {
  const sections = {};
  for (const id of Object.keys(defaultHome)) {
    const def = defaultHome[id], s = saved?.sections?.[id];
    sections[id] = { visible: s?.visible ?? def.visible, updatedAt: s?.updatedAt ?? null, content: { ...def.content, ...(s?.content ?? {}) } };
  }
  return { version: SCHEMA_VERSION, sections };
};

let state = build(typeof window === "undefined" ? null : homeRepository.load());
const subs = new Set();
const notify = () => subs.forEach((f) => f());
const subscribe = (cb) => { subs.add(cb); return () => subs.delete(cb); };

if (typeof window !== "undefined") {
  // keep other tabs (e.g. the public site) in sync
  window.addEventListener("storage", (e) => { if (e.key === KEY) { state = build(homeRepository.load()); notify(); } });
}

const commit = (next) => {
  if (!homeRepository.save(next)) return false; // e.g. storage quota exceeded
  state = next; notify(); return true;
};
const patch = (id, p) => commit({ ...state, sections: { ...state.sections, [id]: { ...state.sections[id], ...p, updatedAt: new Date().toISOString() } } });

export const homeActions = {
  setVisible: (id, visible) => patch(id, { visible }),
  saveSection: (id, { content, visible }) => patch(id, { content, visible }),
  saveContent: (id, content) => patch(id, { content }),
  reset: (id) => patch(id, { content: structuredClone(defaultHome[id].content), visible: defaultHome[id].visible }),
  resetAll: () => commit(build(null)),
};

/** Whole state: { sections: { [id]: { visible, content, updatedAt } } } */
export const useHomeContent = () => useSyncExternalStore(subscribe, () => state);
/** One section: { visible, content, updatedAt } — use this in the public homepage. */
export const useHomeSection = (id) => useHomeContent().sections[id];
