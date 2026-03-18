import { S } from "../data/theme";

export default function Breadcrumbs({ selDom, selDisc, goHome, goDomain, goDisc }) {
  return (
    <div style={{ display: "flex", gap: 3, fontSize: 9, color: S.dim, marginBottom: 10, fontFamily: "monospace", flexWrap: "wrap" }}>
      <span onClick={goHome} style={{ cursor: "pointer", textDecoration: "underline" }}>home</span>
      {selDom && (
        <>
          <span>/</span>
          <span onClick={goDomain} style={{ cursor: "pointer", textDecoration: "underline" }}>{selDom}</span>
        </>
      )}
      {selDisc && (
        <>
          <span>/</span>
          <span onClick={goDisc} style={{ cursor: "pointer", textDecoration: "underline" }}>{selDisc.substring(0, 25)}</span>
        </>
      )}
    </div>
  );
}
