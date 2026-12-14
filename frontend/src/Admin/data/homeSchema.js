import { Navigation, Sparkles, CalendarDays, Users, Image, Award, Megaphone, PanelBottom } from "lucide-react";

const f = (type) => (key, label, o = {}) => ({ type, key, label, ...o });
const text = f("text"), area = f("textarea"), url = f("url"), image = f("image"), number = f("number");
const list = (key, label, fields, o = {}) => ({ type: "list", key, label, fields, ...o });

const heading = [
  text("eyebrow", "Eyebrow label", { placeholder: "e.g. Events", max: 40 }),
  text("title", "Title", { required: true, max: 60 }),
  text("highlight", "Highlighted word(s)", { hint: "Shown in the accent gradient after the title.", max: 40 }),
  area("subtitle", "Subtitle / description", { max: 220 }),
  text("linkLabel", "Link label", { max: 30 }),
  url("linkUrl", "Link URL", { placeholder: "/events" }),
];
const link = [text("label", "Label", { required: true, max: 40 }), url("url", "URL", { required: true, placeholder: "/page or https://…" })];

/** Order = order on the public homepage. `canHide:false` sections can be edited but not hidden. */
export const homeSchema = [
  { id: "navbar", name: "Navigation bar", icon: Navigation, canHide: false, description: "Top menu links and the Log in / Join buttons.",
    summary: (c) => `${c.links.length} links · "${c.joinLabel}" button`,
    fields: [
      list("links", "Menu links", link, { itemLabel: "link", min: 1, max: 8 }),
      text("loginLabel", "Log in label"), url("loginUrl", "Log in URL"),
      text("joinLabel", "Join button label", { required: true }), url("joinUrl", "Join button URL", { required: true }),
    ] },
  { id: "hero", name: "Hero banner", icon: Sparkles, description: "Main headline and banner image at the top of the page.",
    summary: (c) => c.title,
    fields: [
      text("title", "Headline", { required: true, max: 120 }),
      area("subtitle", "Sub-headline (optional)", { max: 200 }),
      image("image", "Banner image", { hint: "Wide image, about 1920×600. Leave empty to keep the original banner." }),
    ] },
  { id: "events", name: "Upcoming events", icon: CalendarDays, description: "Event cards row. Cards come from the Events page automatically.",
    summary: (c) => `${c.title} ${c.highlight} · ${c.count} cards`,
    fields: [...heading, number("count", "Number of event cards", { min: 3, max: 12, required: true, hint: "Cards are pulled automatically from Events." })] },
  { id: "squads", name: "Leading squads", icon: Users, description: "Featured team cards. Teams come from the Teams page automatically.",
    summary: (c) => `${c.title} ${c.highlight} · ${c.count} cards`,
    fields: [...heading, number("count", "Number of team cards", { min: 4, max: 12, required: true, hint: "Cards are pulled automatically from Teams." })] },
  { id: "gallery", name: "Community gallery", icon: Image, description: "Photo grid with a heading.",
    summary: (c) => (c.images.length ? `${c.images.length} custom photos` : "Using default photos"),
    fields: [...heading, list("images", "Gallery photos", [image("image", "Photo", { required: true }), text("caption", "Caption / alt text", { max: 80 })],
      { itemLabel: "photo", max: 12, hint: "Leave empty to keep the original homepage photos." })] },
  { id: "brands", name: "Partner brands", icon: Award, description: "Scrolling strip of partner brand logos.",
    summary: (c) => `${c.items.length} brands`,
    fields: [list("items", "Brands", [text("name", "Brand name", { required: true, max: 40 }), image("logo", "Logo", { hint: "Transparent PNG/SVG works best. Without a logo the name is shown." })],
      { itemLabel: "brand", max: 16 })] },
  { id: "cta", name: "Call to action", icon: Megaphone, description: "Closing headline with two buttons.",
    summary: (c) => `${c.title} ${c.highlight}`,
    fields: [
      text("title", "Headline", { required: true, max: 60 }), text("highlight", "Highlighted part", { max: 60 }),
      text("primaryLabel", "Primary button label", { required: true }), url("primaryUrl", "Primary button URL", { required: true }),
      text("secondaryLabel", "Secondary button label"), url("secondaryUrl", "Secondary button URL"),
    ] },
  { id: "footer", name: "Footer", icon: PanelBottom, description: "Description, link columns, newsletter, social links and copyright.",
    summary: (c) => `${c.columns.length} link columns · ${c.socials.length} social links`,
    fields: [
      area("description", "Description", { max: 240 }),
      list("columns", "Link columns", [text("title", "Column title", { required: true, max: 30 }), list("links", "Links", link, { itemLabel: "link", max: 8 })], { itemLabel: "column", max: 4 }),
      text("newsletterTitle", "Newsletter title"), area("newsletterText", "Newsletter text", { max: 160 }),
      text("newsletterPlaceholder", "Email placeholder"), text("newsletterButton", "Newsletter button label"),
      list("socials", "Social links", [text("platform", "Platform", { required: true, max: 30 }), url("url", "URL", { required: true })], { itemLabel: "link", max: 8 }),
      text("copyright", "Copyright text", { max: 160 }),
    ] },
];
