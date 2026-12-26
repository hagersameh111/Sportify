import { prisma } from "./prisma.js";

const include = { race_categories: { orderBy: { sort_order: "asc" } } };
const sports = new Set(["Running", "Padel", "Cycling", "Swimming", "Triathlon", "Football"]);

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function validate(body, publishing = false) {
  const type = body?.type;
  const title = cleanText(body?.title);
  const sport = cleanText(body?.sport);
  const city = cleanText(body?.city);
  const startsAt = new Date(body?.startsAt);
  const errors = [];
  if (!["RACE", "TEAM"].includes(type)) errors.push("Choose a race or team event.");
  if (!title || title.length > 160) errors.push("Event title is required (up to 160 characters).");
  if (!sports.has(sport)) errors.push("Choose a supported sport.");
  if (!city || city.length > 100) errors.push("City is required (up to 100 characters).");
  if (!body?.startsAt || Number.isNaN(startsAt.getTime())) errors.push("A valid date and time are required.");
  if (type === "TEAM" && !cleanText(body?.teamName)) errors.push("Team name is required.");
  if (type === "TEAM" && body.priceAED !== "" && body.priceAED != null && (!Number.isFinite(Number(body.priceAED)) || Number(body.priceAED) < 0)) errors.push("Price must be zero or greater.");
  if (type === "RACE" && !Array.isArray(body.categories)) errors.push("Race categories must be a list.");
  if (type === "RACE" && publishing && (!body.categories?.length || body.categories.some(c => !cleanText(c.name) || !cleanText(c.distance)))) errors.push("Add at least one race category with a name and distance before publishing.");
  for (const category of body.categories || []) {
    if (!cleanText(category.name) || !cleanText(category.distance)) errors.push("Every race category needs a name and distance.");
    if (category.feeAED !== "" && category.feeAED != null && (!Number.isFinite(Number(category.feeAED)) || Number(category.feeAED) < 0)) errors.push("Category fees must be zero or greater.");
    if (category.capacity !== "" && category.capacity != null && (!Number.isInteger(Number(category.capacity)) || Number(category.capacity) < 0)) errors.push("Category capacity must be zero or greater.");
  }
  if (body.capacity !== "" && body.capacity != null && (!Number.isInteger(Number(body.capacity)) || Number(body.capacity) < 0)) errors.push("Capacity must be zero or greater.");
  if (body.imageUrl && (typeof body.imageUrl !== "string" || body.imageUrl.length > 2000)) errors.push("Image URL is too long.");
  return { errors, value: { type, title, sport, city, startsAt, body } };
}

function dataFor(value, status = "DRAFT") {
  const { body, type, title, sport, city, startsAt } = value;
  return {
    type, title, sport, city, starts_at: startsAt, status,
    description: cleanText(body.description) || null,
    venue: cleanText(body.venue) || null,
    image_url: cleanText(body.imageUrl) || null,
    team_name: type === "TEAM" ? cleanText(body.teamName) : null,
    price_aed: type === "TEAM" && body.priceAED !== "" && body.priceAED != null ? Number(body.priceAED) : null,
    capacity: body.capacity !== "" && body.capacity != null ? Number(body.capacity) : null,
  };
}

function categoryData(categories = []) {
  return categories.map((c, i) => ({
    name: cleanText(c.name), distance: cleanText(c.distance),
    fee_aed: c.feeAED !== "" && c.feeAED != null ? Number(c.feeAED) : null,
    capacity: c.capacity !== "" && c.capacity != null ? Number(c.capacity) : null,
    sort_order: i,
  }));
}

function serialize(event) {
  return {
    id: event.id.toString(), type: event.type, status: event.status,
    title: event.title, sport: event.sport, description: event.description,
    startsAt: event.starts_at.toISOString(), city: event.city, venue: event.venue,
    imageUrl: event.image_url, teamName: event.team_name,
    priceAED: event.price_aed == null ? null : Number(event.price_aed),
    capacity: event.capacity,
    categories: event.race_categories.map(c => ({ id: c.id.toString(), name: c.name, distance: c.distance, feeAED: c.fee_aed == null ? null : Number(c.fee_aed), capacity: c.capacity })),
    createdAt: event.created_at.toISOString(), updatedAt: event.updated_at.toISOString(),
  };
}

export async function listPublicEvents(_req, res, next) {
  try {
    const events = await prisma.events.findMany({ where: { status: "PUBLISHED", starts_at: { gte: new Date() } }, orderBy: { starts_at: "asc" }, include });
    return res.json({ events: events.map(serialize) });
  } catch (error) { return next(error); }
}

export async function getPublicEvent(req, res, next) {
  try {
    if (!/^\d+$/.test(req.params.id)) return res.status(404).json({ error: "Event not found." });
    const event = await prisma.events.findFirst({ where: { id: BigInt(req.params.id), status: "PUBLISHED" }, include });
    if (!event) return res.status(404).json({ error: "Event not found." });
    return res.json({ event: serialize(event) });
  } catch (error) { return next(error); }
}

export async function listEvents(req, res, next) {
  try {
    const status = req.query.status;
    const events = await prisma.events.findMany({ where: status && ["DRAFT", "PUBLISHED", "CANCELLED"].includes(status) ? { status } : {}, orderBy: [{ starts_at: "asc" }, { id: "desc" }], include });
    return res.json({ events: events.map(serialize) });
  } catch (error) { return next(error); }
}

export async function createEvent(req, res, next) {
  try {
    const { errors, value } = validate(req.body);
    if (errors.length) return res.status(400).json({ error: errors[0], errors });
    const event = await prisma.events.create({ data: { ...dataFor(value), ...(value.type === "RACE" ? { race_categories: { create: categoryData(req.body.categories) } } : {}) }, include });
    return res.status(201).json({ event: serialize(event) });
  } catch (error) { return next(error); }
}

export async function updateEvent(req, res, next) {
  try {
    if (!/^\d+$/.test(req.params.id)) return res.status(404).json({ error: "Event not found." });
    const id = BigInt(req.params.id);
    const existing = await prisma.events.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: "Event not found." });
    const { errors, value } = validate({ ...req.body, type: existing.type });
    if (errors.length) return res.status(400).json({ error: errors[0], errors });
    const event = await prisma.$transaction(async tx => {
      if (existing.type === "RACE") await tx.race_categories.deleteMany({ where: { event_id: id } });
      return tx.events.update({ where: { id }, data: { ...dataFor(value, existing.status), ...(existing.type === "RACE" ? { race_categories: { create: categoryData(req.body.categories) } } : {}) }, include });
    });
    return res.json({ event: serialize(event) });
  } catch (error) { return next(error); }
}

export async function changeEventStatus(req, res, next) {
  try {
    if (!/^\d+$/.test(req.params.id)) return res.status(404).json({ error: "Event not found." });
    const id = BigInt(req.params.id);
    const event = await prisma.events.findUnique({ where: { id }, include });
    if (!event) return res.status(404).json({ error: "Event not found." });
    const status = req.params.action === "publish" ? "PUBLISHED" : req.params.action === "cancel" ? "CANCELLED" : null;
    if (!status) return res.status(404).json({ error: "Action not found." });
    if (status === "PUBLISHED" && event.type === "RACE" && event.race_categories.length === 0) return res.status(400).json({ error: "Add at least one race category before publishing." });
    const updated = await prisma.events.update({ where: { id }, data: { status }, include });
    return res.json({ event: serialize(updated) });
  } catch (error) { return next(error); }
}
