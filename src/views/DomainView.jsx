import { S } from "../data/theme";
import { DM } from "../data/domains";
import TX from "../data/taxonomy";
import C from "../data/topics";

export default function DomainView({ domain, onSelectDisc }) {
  const dm = DM.find((d) => d.id === domain);
  const discs = TX[domain] ? Object.entries(TX[domain]) : [];

  return (
    <div>
      <div style={{ fontSize: 16, fontWeight: 800, color: dm?.c || S.txt, marginBottom: 3 }}>{domain}</div>
      <div style={{ fontSize: 10, color: S.mut, marginBottom: 14 }}>{dm?.d}</div>
      {discs.map(([disc, topics], i) => {
        const live = topics.filter((t) => C[t]).length;
        return (
          <div key={i} onClick={() => { if (topics.length > 0) onSelectDisc(disc); }}
            style={{ padding: "10px 12px", borderRadius: 8, background: S.card, border: "1px solid " + S.bdr, cursor: topics.length > 0 ? "pointer" : "default", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {live > 0 && <span style={{ width: 5, height: 5, borderRadius: 3, background: "#2DD4BF" }} />}
              <span style={{ fontSize: 11, color: topics.length > 0 ? S.txt : S.dim }}>{disc}</span>
            </div>
            <span style={{ fontSize: 9, color: S.dim }}>{topics.length > 0 ? topics.length : ""}</span>
          </div>
        );
      })}
    </div>
  );
}
