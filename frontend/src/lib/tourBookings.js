const KEY = "tourBookings:v1";

/** Persistence for booking requests. Today: localStorage. Swap `save` for a POST to your API later. */
export const tourBookings = {
  list() { try { return JSON.parse(localStorage.getItem(KEY)) ?? []; } catch { return []; } },
  save(request) {
    const ref = `TB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record = { ref, createdAt: new Date().toISOString(), status: "new", ...request };
    try { localStorage.setItem(KEY, JSON.stringify([record, ...this.list()])); } catch { /* storage unavailable: still confirm in the UI */ }
    return record;
  },
};
