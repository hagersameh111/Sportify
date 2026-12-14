import { useSyncExternalStore } from "react";
import { seedTeams } from "./teams";

let teams = seedTeams;
const subs = new Set();
const emit = () => subs.forEach((f) => f());

export const useTeams = () =>
  useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => teams);

export const teamsActions = {
  add(t) {
    teams = [...teams, { ...t, id: Date.now(), code: `SP-${String(teams.length + 1).padStart(3, "0")}` }];
    emit();
  },
  update(id, patch) {
    teams = teams.map((t) => (t.id === id ? { ...t, ...(typeof patch === "function" ? patch(t) : patch) } : t));
    emit();
  },
  remove(id) { teams = teams.filter((t) => t.id !== id); emit(); },
};
