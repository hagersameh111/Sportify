async function request(path, options = {}) {
  const response = await fetch(`/api/admin/auth/${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  if (response.status === 204) return null;

  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Could not complete the request.");
  return body;
}

export const adminApi = {
  login: ({ email, password }) => request("login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  }),
  current: () => request("me"),
  logout: () => request("logout", { method: "POST" }),
};
