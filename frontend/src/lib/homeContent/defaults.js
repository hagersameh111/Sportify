// Default homepage content. Used to seed the admin UI and as the fallback for the public site.
// Empty image strings mean "use the original image already built into the public page".
export const SCHEMA_VERSION = 1;

const sec = (content, visible = true) => ({ visible, content });
const link = (label, url) => ({ label, url });

export const defaultHome = {
  navbar: sec({
    links: [link("Home", "/"), link("Events", "/events"), link("Teams", "/teams"), link("Training", "/training"), link("Community", "/community")],
    loginLabel: "Log In", loginUrl: "/signin", joinLabel: "Join Now", joinUrl: "/signup",
  }),
  hero: sec({ title: "Discover Teams, Events & Communities Around You", subtitle: "", image: "" }),
  events: sec({
    eyebrow: "Events", title: "Upcoming", highlight: "Events", subtitle: "Challenge yourself in our premier endurance events.",
    linkLabel: "Explore more", linkUrl: "/events", count: 9,
  }),
  squads: sec({
    eyebrow: "Community matters", title: "Leading", highlight: "Squads",
    subtitle: "Endurance is a solo sport, but improvement is a team effort. Connect with local clubs that match your pace and goals.",
    linkLabel: "Explore more", linkUrl: "/teams", count: 8,
  }),
  gallery: sec({
    eyebrow: "Gallery", title: "Community in", highlight: "Motion", subtitle: "Moments captured from our training sessions and events.",
    linkLabel: "Explore more", linkUrl: "/gallery", images: [],
  }),
  brands: sec({ items: ["Nike", "Puma", "Adidas", "New Balance", "American Eagle"].map((name) => ({ name, logo: "" })) }),
  cta: sec({
    title: "Ready to", highlight: "unleash your potential?",
    primaryLabel: "Create account now", primaryUrl: "/signup", secondaryLabel: "Explore all activities", secondaryUrl: "/events",
  }),
  footer: sec({
    description: "The digital heartbeat of the global sports community. Join the movement and push your limits.",
    columns: [
      { title: "Discover", links: [link("Find Teams", "/teams"), link("Upcoming Events", "/events"), link("Marketplace", "/marketplace"), link("Leaderboards", "/leaderboards")] },
      { title: "Support", links: [link("Newsletter Signup", "#newsletter"), link("Community Guidelines", "/guidelines"), link("Privacy Policy", "/privacy"), link("Support Center", "/support")] },
    ],
    newsletterTitle: "Stay tuned", newsletterText: "Get the latest event drops and team updates.", newsletterPlaceholder: "Your email", newsletterButton: "Go",
    socials: [{ platform: "Twitter", url: "#" }, { platform: "Instagram", url: "#" }, { platform: "Facebook", url: "#" }, { platform: "YouTube", url: "#" }],
    copyright: "© 2026 Sportify Sports Community. All rights reserved.",
  }),
};
