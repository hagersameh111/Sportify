async function request(path, options = {}) {
  const response = await fetch(`/api/admin/events${path}`, { ...options, credentials: "include", headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers } });
  const body = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body?.error || "Could not complete the request.");
  return body;
}
export const eventsApi = {
  list: () => request(""),
  create: (event) => request("", { method: "POST", body: JSON.stringify(event) }),
  update: (id, event) => request(`/${id}`, { method: "PUT", body: JSON.stringify(event) }),
  publish: (id) => request(`/${id}/publish`, { method: "POST" }),
  cancel: (id) => request(`/${id}/cancel`, { method: "POST" }),
};
