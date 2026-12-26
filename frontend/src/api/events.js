async function request(path) {
  const response = await fetch(`/api/events${path}`);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Events could not be loaded.");
  return body;
}
const fallbackImage = "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80";
export function toPublicEvent(event) {
  const date = new Date(event.startsAt);
  const fee = event.type === "TEAM" ? event.priceAED : event.categories.find((item) => item.feeAED != null)?.feeAED;
  return {
    ...event,
    image: event.imageUrl || fallbackImage,
    category: event.sport.toUpperCase(),
    location: `${event.city}, UAE`,
    country: "United Arab Emirates",
    eventDate: new Intl.DateTimeFormat("en-AE", { timeZone: "Asia/Dubai", dateStyle: "medium" }).format(date),
    eventTime: new Intl.DateTimeFormat("en-AE", { timeZone: "Asia/Dubai", timeStyle: "short" }).format(date),
    price: fee ?? 0,
    summary: event.type === "RACE" ? `${event.categories.length} race ${event.categories.length === 1 ? "category" : "categories"}` : `Team event · ${event.teamName}`,
    races: event.categories.map((item) => ({ name: item.name, distance: item.distance, fee: item.feeAED })),
  };
}
export async function getPublicEvents() {
  const { events } = await request("");
  return events.map(toPublicEvent);
}
export async function getPublicEvent(id) {
  const { event } = await request(`/${encodeURIComponent(id)}`);
  return toPublicEvent(event);
}
