import { S } from "../data/theme";
import { DM } from "../data/domains";
import TX from "../data/taxonomy";
import C from "../data/topics";

export default function DisciplineView({ domain, discipline, prog, onSelectTopic }) {
  const dm = DM.find((d) => d.id === domain);
  const topics = TX[domain]?.[discipline] || [];

  return (
    <div>
      <div style={{ fontSize: 14, fontWeight: 800, color: S.txt, marginBottom: 3 }}>{discipline}</div>
      <div style={{ fontSize: 10, color: S.mut, marginBottom: 14 }}>{topics.length} topics</div>
      {topics.map((t, i) => {
        const hasC = !!C[t];
        const done = prog[t]?.bv;
        return (
          <div key={i} onClick={() => hasC ? onSelectTopic(t) : null}
            style={{ padding: "8px 12px", borderRadius: 8, background: S.card, border: "1px solid " + (hasC ? (dm?.c || "#888") + "44" : S.bdr), cursor: hasC ? "pointer" : "default", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {done ? <span style={{ width: 6, height: 6, borderRadius: 3, background: "#4ADE80" }} /> : hasC ? <span style={{ width: 6, height: 6, borderRadius: 3, background: "#2DD4BF" }} /> : null}
              <span style={{ fontSize: 11, color: hasC ? S.txt : S.dim }}>{t}</span>
            </div>
            {hasC && !done && <span style={{ fontSize: 8, color: "#2DD4BF", fontFamily: "monospace" }}>5 tabs</span>}
            {done && <span style={{ fontSize: 8, color: "#4ADE80", fontFamily: "monospace" }}>done</span>}
          </div>
        );
      })}
    </div>
  );
}
