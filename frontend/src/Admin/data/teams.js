export const sports = ["Running", "Cycling", "Padel", "Swimming", "Football"];
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const statuses = ["Active", "Paused"];

export const fmtTime = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  return `${String(h % 12 || 12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};
export const initials = (name = "") => name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
export const blankSession = () => ({ day: "Mon", time: "18:00", name: "", description: "", location: "" });
export const emptyTeam = () => ({
  name: "", sport: "Running", city: "", coach: "", members: 1, founded: new Date().getFullYear(), rating: 5,
  status: "Active", tone: "primary", logo: null, sessions: [blankSession(), blankSession(), blankSession()], achievements: ["", "", ""],
});

const desc = "Sustained pace work to improve speed and race endurance.";
const s = (day, time, name, location) => ({ day, time, name, description: desc, location });
const base = { status: "Active", logo: null };

export const seedTeams = [
  { ...base, id: 1, code: "SP-001", name: "Abu Dhabi Running Team", sport: "Running", city: "Abu Dhabi", coach: "Omar Al Mansouri", members: 38, founded: 2021, rating: 4.9, tone: "primary",
    sessions: [s("Mon", "06:00", "Tempo run", "Abu Dhabi"), s("Wed", "18:30", "Track intervals", "Abu Dhabi"), s("Sat", "05:30", "Long run", "Abu Dhabi")],
    achievements: ["10K champions", "12 podium finishes", "Community team 2025"] },
  { ...base, id: 2, code: "SP-002", name: "Velocity Riders", sport: "Cycling", city: "Abu Dhabi", coach: "Khalid Saeed", members: 24, founded: 2020, rating: 4.8, tone: "tertiary",
    sessions: [s("Tue", "05:45", "Endurance ride", "Abu Dhabi"), s("Thu", "05:45", "Hill repeats", "Abu Dhabi"), s("Sat", "05:00", "Group ride", "Abu Dhabi")],
    achievements: ["UAE Tour amateur winners"] },
  { ...base, id: 3, code: "SP-003", name: "Padel Pulse", sport: "Padel", city: "Dubai", coach: "Sara Al Kaabi", members: 16, founded: 2022, rating: 4.7, tone: "secondary",
    sessions: [s("Mon", "19:00", "Tactical drills", "Dubai"), s("Wed", "19:00", "Match play", "Dubai"), s("Fri", "18:00", "Social doubles", "Dubai")],
    achievements: ["City league champions"] },
  { ...base, id: 4, code: "SP-004", name: "Marina Pacers", sport: "Running", city: "Dubai Marina", coach: "Layla Hassan", members: 29, founded: 2019, rating: 4.6, tone: "success",
    sessions: [s("Tue", "06:15", "Easy 5K", "Dubai Marina"), s("Thu", "06:15", "Speed session", "Dubai Marina"), s("Sun", "06:00", "Long run", "Dubai Marina")],
    achievements: ["Corporate relay winners"] },
  { ...base, id: 5, code: "SP-005", name: "Summit Chain", sport: "Cycling", city: "Al Ain", coach: "Yousef Nasser", members: 21, founded: 2018, rating: 4.5, tone: "warning", status: "Paused",
    sessions: [s("Wed", "05:30", "Climbing skills", "Al Ain"), s("Fri", "05:30", "Endurance ride", "Al Ain"), s("Sat", "05:00", "Jebel Hafeet climb", "Al Ain")],
    achievements: ["Jebel Hafeet challenge"] },
  { ...base, id: 6, code: "SP-006", name: "Court Collective", sport: "Padel", city: "Sharjah", coach: "Rashid Omar", members: 18, founded: 2023, rating: 4.4, tone: "dark",
    sessions: [s("Tue", "20:00", "Skills clinic", "Sharjah"), s("Thu", "20:00", "Match play", "Sharjah"), s("Sat", "17:00", "Open court", "Sharjah")],
    achievements: ["Sharjah league finalists"] },
];
