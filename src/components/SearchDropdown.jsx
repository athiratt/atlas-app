import { useState, useMemo } from "react";
import { S } from "../data/theme";
import { DM } from "../data/domains";
import TX from "../data/taxonomy";
import C from "../data/topics";

export default function SearchDropdown({ onSelect }) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    if (!search || search.length < 2) return [];
    const q = search.toLowerCase();
    const r = [];
    for (const [dname, discs] of Object.entries(TX)) {
      const dm = DM.find((d) => d.id === dname);
      for (const [disc, topics] of Object.entries(discs)) {
        for (const t of topics) {
          if (t.toLowerCase().includes(q) || disc.toLowerCase().includes(q)) {
            r.push({ dom: dname, disc, topic: t, color: dm?.c || "#888", live: !!C[t] });
            if (r.length >= 12) return r;
          }
        }
      }
    }
    return r;
  }, [search]);

  return (
    <div style={{ position: "relative", margin: "0 0 12px" }}>
      <input
        value={search}
        onChange={(e) => { setSearch(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        placeholder="Search topics..."
        style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid " + S.bdr, background: S.card, color: S.txt, fontSize: 11, outline: "none", boxSizing: "border-box" }}
      />
      {search.length >= 2 && open && results.length > 0 && (
        <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10, background: S.card, border: "1px solid " + S.bdr, borderRadius: 8, marginTop: 3, maxHeight: 200, overflowY: "auto" }}>
          {results.map((r, i) => (
            <div key={i}
              onMouseDown={() => { onSelect(r); setSearch(""); }}
              style={{ padding: "6px 10px", cursor: "pointer", borderBottom: "1px solid " + S.bdr }}>
              <div style={{ fontSize: 8, color: r.color }}>{r.dom} / {r.disc}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, color: S.txt }}>
                {r.live && <span style={{ width: 5, height: 5, borderRadius: 3, background: "#2DD4BF" }} />}
                {r.topic}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
