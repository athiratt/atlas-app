import raw from "./taxonomy_v2.json";

// Transform JSON into { Domain: { Discipline: [topic, ...] } }
// Strip metadata (desc, color, icon) — we use DM for colors
const TX = {};
for (const [domain, meta] of Object.entries(raw)) {
  TX[domain] = {};
  if (meta.disciplines) {
    for (const [disc, topics] of Object.entries(meta.disciplines)) {
      TX[domain][disc] = topics;
    }
  }
}

export default TX;
