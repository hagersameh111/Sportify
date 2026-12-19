import { Sparkles, CalendarDays, Users, Image, Award, Megaphone, PanelBottom } from "lucide-react";

/** Suggested internal pages shown in every link field (users can still type any URL). */
export const pageSuggestions = [
  ["/", "Home"], ["/events", "Events"], ["/teams", "Teams"], ["/tours", "Tours"], ["/training", "Training"],
  ["/marketplace", "Marketplace"], ["/gallery", "Gallery"], ["/community", "Community"], ["/signup", "Sign up"], ["/signin", "Sign in"],
];

const f = (type) => (key, label, o = {}) => ({ type, key, label, ...o });
const text = f("text"), area = f("textarea"), url = f("url"), image = f("image"), number = f("number");
const list = (key, label, fields, o = {}) => ({ type: "list", key, label, fields, ...o });
const group = (name, fields) => fields.map((x) => ({ ...x, group: name }));

const heading = [
  ...group("Heading", [
    text("title", "Title", { required: true, max: 60, placeholder: "e.g. Upcoming" }),
    text("highlight", "Highlighted word(s)", { max: 40, half: true, hint: "Shown in the accent gradient." }),
    text("eyebrow", "Small label above", { max: 40, half: true, hint: "e.g. Events" }),
    area("subtitle", "Description", { max: 220 }),
  ]),
  ...group("“Explore more” link", [
    text("linkLabel", "Link text", { max: 30, half: true }),
    url("linkUrl", "Link goes to", { half: true, placeholder: "/events" }),
  ]),
];
const link = [text("label", "Label", { required: true, max: 40, half: true }), url("url", "Goes to", { required: true, half: true, placeholder: "/page or https://…" })];

/** Order = order on the public homepage. The navigation bar is intentionally NOT managed here. */
export const homeSchema = [
  { id: "hero", name: "Hero banner", icon: Sparkles, description: "Main headline and banner image at the top of the page.",
    summary: (c) => c.title,
    fields: [
      ...group("Headline", [text("title", "Headline", { required: true, max: 120 }), area("subtitle", "Sub-headline (optional)", { max: 200 })]),
      ...group("Banner", [image("image", "Banner image", { hint: "Wide image, about 1920×600. Leave empty to keep the original banner." })]),
    ] },
  { id: "events", name: "Upcoming events", icon: CalendarDays, description: "Event cards row. Cards come from the Events page automatically.",
    summary: (c) => `${c.title} ${c.highlight} · ${c.count} cards`,
    fields: [...heading, ...group("Cards", [number("count", "Event cards to show", { min: 3, max: 12, unit: "cards", hint: "Cards are pulled automatically from Events." })])] },
  { id: "squads", name: "Leading squads", icon: Users, description: "Featured team cards. Teams come from the Teams page automatically.",
    summary: (c) => `${c.title} ${c.highlight} · ${c.count} cards`,
    fields: [...heading, ...group("Cards", [number("count", "Team cards to show", { min: 4, max: 12, unit: "cards", hint: "Cards are pulled automatically from Teams." })])] },
  { id: "gallery", name: "Community gallery", icon: Image, description: "Photo grid with a heading.",
    summary: (c) => (c.images.length ? `${c.images.length} custom photos` : "Using default photos"),
    fields: [...heading, ...group("Photos", [list("images", "Gallery photos", [image("image", "Photo", { required: true }), text("caption", "Caption / alt text", { max: 80 })],
      { itemLabel: "photo", max: 12, hint: "Leave empty to keep the original homepage photos." })])] },
  { id: "brands", name: "Partner brands", icon: Award, description: "Scrolling strip of partner brand logos.",
    summary: (c) => `${c.items.length} brands`,
    fields: [list("items", "Brands", [text("name", "Brand name", { required: true, max: 40 }), image("logo", "Logo", { compact: true, hint: "Transparent PNG/SVG works best. Without a logo the name is shown." })],
      { itemLabel: "brand", max: 16 })] },
  { id: "cta", name: "Call to action", icon: Megaphone, description: "Closing headline with two buttons.",
    summary: (c) => `${c.title} ${c.highlight}`,
    fields: [
      ...group("Headline", [text("title", "Headline", { required: true, max: 60 }), text("highlight", "Highlighted part", { max: 60, hint: "Shown in the accent gradient." })]),
      ...group("Main button", [text("primaryLabel", "Button text", { required: true, half: true }), url("primaryUrl", "Goes to", { required: true, half: true })]),
      ...group("Second button (optional)", [text("secondaryLabel", "Button text", { half: true }), url("secondaryUrl", "Goes to", { half: true })]),
    ] },
  { id: "footer", name: "Footer", icon: PanelBottom, description: "Description, link columns, newsletter, social links and copyright.",
    summary: (c) => `${c.columns.length} link columns · ${c.socials.length} social links`,
    fields: [
      ...group("About", [area("description", "Description", { max: 240 })]),
      ...group("Link columns", [list("columns", "Columns", [text("title", "Column title", { required: true, max: 30 }), list("links", "Links", link, { itemLabel: "link", max: 8 })], { itemLabel: "column", max: 4 })]),
      ...group("Newsletter", [text("newsletterTitle", "Title", { half: true }), text("newsletterButton", "Button text", { half: true }),
        area("newsletterText", "Text", { max: 160 }), text("newsletterPlaceholder", "Email placeholder")]),
      ...group("Social links", [list("socials", "Social links", [text("platform", "Platform", { required: true, max: 30, half: true }), url("url", "Profile URL", { required: true, half: true })], { itemLabel: "link", max: 8 })]),
      ...group("Legal", [text("copyright", "Copyright text", { max: 160 })]),
    ] },
];
