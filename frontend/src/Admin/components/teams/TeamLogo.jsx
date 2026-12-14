import { initials } from "../../data/teams";

// Avatar tones map to theme tokens only.
const tones = {
  primary: "bg-primary text-primary-fg", secondary: "bg-secondary text-secondary-fg", tertiary: "bg-tertiary text-tertiary-fg",
  success: "bg-success text-primary-fg", warning: "bg-warning text-primary-fg", dark: "bg-dark text-dark-fg",
};
const sizes = { md: "h-11 w-11 text-xs", lg: "h-16 w-16 text-base", xl: "h-14 w-14 text-xs" };

export default function TeamLogo({ team, size = "md" }) {
  return team.logo
    ? <img src={team.logo} alt={team.name} className={`${sizes[size]} shrink-0 rounded-card object-cover`} />
    : <span className={`grid shrink-0 place-items-center rounded-card font-bold ${tones[team.tone] ?? tones.primary} ${sizes[size]}`}>{initials(team.name)}</span>;
}
