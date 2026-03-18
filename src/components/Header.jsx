import { S } from "../data/theme";

export default function Header({ xp, level, goHome }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
      <div onClick={goHome} style={{ cursor: "pointer" }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-1px", background: "linear-gradient(135deg,#2DD4BF,#A78BFA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Atlas</div>
        <div style={{ fontSize: 9, color: S.dim, letterSpacing: "1px", textTransform: "uppercase" }}>data / ai / business / 1,055 topics</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#A78BFA", fontFamily: "monospace" }}>L{level}</div>
        <div style={{ width: 60, height: 4, background: "#252545", borderRadius: 2, overflow: "hidden" }}>
          <div style={{ width: (xp % 100) + "%", height: "100%", background: "linear-gradient(90deg,#A78BFA,#60A5FA)", borderRadius: 2, transition: "width 0.6s" }} />
        </div>
        <div style={{ fontSize: 9, color: S.dim, fontFamily: "monospace" }}>{xp}xp</div>
      </div>
    </div>
  );
}
