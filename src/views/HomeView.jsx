import { S } from "../data/theme";
import { DM } from "../data/domains";
import TX from "../data/taxonomy";

export default function HomeView({ onSelect }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 6 }}>
      {DM.map((d) => {
        const discs = TX[d.id] ? Object.keys(TX[d.id]) : [];
        const tc = TX[d.id] ? Object.values(TX[d.id]).reduce((a, t) => a + t.length, 0) : 0;
        const dc = discs.length;
        return (
          <div key={d.id} onClick={() => onSelect(d.id)}
            style={{ background: S.card, borderRadius: 10, padding: "12px 10px", cursor: "pointer", border: "1px solid " + S.bdr, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 6, right: 8, fontSize: 24, fontWeight: 900, color: d.c, opacity: 0.07 }}>{d.g}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: d.c }}>{d.id}</div>
            <div style={{ fontSize: 9, color: S.mut, marginTop: 1 }}>{d.d}</div>
            <div style={{ fontSize: 8, color: S.dim, fontFamily: "monospace", marginTop: 6 }}>{dc}d / {tc}t</div>
          </div>
        );
      })}
    </div>
  );
}
