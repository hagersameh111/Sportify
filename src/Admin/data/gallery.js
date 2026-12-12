export const defaultCategories = [
  { name: "Race Day", description: "", hidden: false }, { name: "Training", description: "", hidden: false },
  { name: "Team In Action", description: "", hidden: false }, { name: "Awards", description: "", hidden: false },
  { name: "Behind The Scenes", description: "", hidden: false }, { name: "Community", description: "", hidden: false },
];
const cats = ["Race Day", "Training", "Awards", "Community", "Behind The Scenes", "Training", "Race Day", "Awards"];
const mockImages = ["/runn.jpg", "/cyy.jpg", "/padel.png"];
export const photos = cats.map((category, i) => ({
  id: i + 1, caption: i < 3 ? "Finish line celebrations at ADM 2025" : "Wednesday long run group — Corniche",
  category, date: "2026-07-22", uploadedBy: "Admin", featured: i < 3, image: mockImages[i % mockImages.length],
}));
export const formatDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}, ${d.getFullYear()}`;
};
