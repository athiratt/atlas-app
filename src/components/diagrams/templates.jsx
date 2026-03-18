import { S } from "../../data/theme";

// 1. FLOW — Linear pipeline (3-6 nodes), click to step
export function DiagFlow({ data, step, setStep }) {
  const nodes = data.nodes || [];
  const n = nodes.length;
  const W = 420, nodeW = Math.min(85, (W - 20) / n - 8), pad = (W - n * (nodeW + 8) + 8) / 2;
  return (
    <svg viewBox={`0 0 ${W} 60`} style={{ width: "100%", maxWidth: W }}>
      {nodes.map((nd, i) => {
        const x = pad + i * (nodeW + 8);
        const a = step === i;
        return (
          <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
            {i > 0 && <line x1={x - 6} y1={30} x2={x + 2} y2={30} stroke={step >= i ? (nd.c || "#555") : S.bdr} strokeWidth={1} />}
            <rect x={x} y={6} width={nodeW} height={44} rx={8} fill={a ? (nd.c || "#A78BFA") + "22" : "#131313"} stroke={a ? nd.c || "#A78BFA" : step >= i ? (nd.c || "#555") + "66" : S.bdr} strokeWidth={a ? 1.5 : 0.8} />
            <text x={x + nodeW / 2} y={24} textAnchor="middle" fill={step >= i ? nd.c || "#A78BFA" : S.dim} fontSize={nodeW < 70 ? "8" : "10"} fontWeight="600" fontFamily="system-ui">{nd.l}</text>
            {nd.sub && <text x={x + nodeW / 2} y={40} textAnchor="middle" fill={S.dim} fontSize="7" fontFamily="system-ui">{nd.sub}</text>}
          </g>
        );
      })}
    </svg>
  );
}

// 2. CYCLE — Circular loop (2-4 nodes), click to rotate
export function DiagCycle({ data, step, setStep }) {
  const nodes = data.nodes || [];
  const n = nodes.length;
  const CX = 200, CY = 130, R = 90;
  return (
    <svg viewBox="0 0 400 270" style={{ width: "100%", maxWidth: 380 }}>
      {nodes.map((nd, i) => {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
        const x = CX + Math.cos(angle) * R;
        const y = CY + Math.sin(angle) * R;
        const a = step === i;
        return (
          <g key={i} onClick={() => setStep((step + 1) % n)} style={{ cursor: "pointer" }}>
            <circle cx={x} cy={y} r={a ? 36 : 30} fill={a ? (nd.c || "#A78BFA") + "22" : "#1a1a2e"} stroke={a ? nd.c || "#A78BFA" : "#525269"} strokeWidth={a ? 2 : 1} />
            <text x={x} y={y + 4} textAnchor="middle" fill={a ? nd.c || "#A78BFA" : "#666"} fontSize="11" fontWeight="600" fontFamily="system-ui">{nd.l}</text>
          </g>
        );
      })}
      {data.center && <text x={CX} y={CY + 4} textAnchor="middle" fill="#444" fontSize="10" fontFamily="system-ui">{data.center}</text>}
    </svg>
  );
}

// 3. LAYERS — Stacked horizontal bands, click to highlight
export function DiagLayers({ data, step, setStep }) {
  const layers = data.nodes || [];
  const n = layers.length;
  const gap = 50, baseW = 380;
  return (
    <svg viewBox={`0 0 420 ${n * gap + 10}`} style={{ width: "100%", maxWidth: 400 }}>
      {layers.map((nd, i) => {
        const w = nd.w || baseW - i * ((baseW - 140) / Math.max(n - 1, 1));
        const x = (420 - w) / 2;
        const a = step === i;
        return (
          <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
            <rect x={x} y={i * gap + 5} width={w} height={40} rx={10} fill={a ? (nd.c || "#A78BFA") + "20" : "#131313"} stroke={a ? nd.c || "#A78BFA" : "#333"} strokeWidth={a ? 1.5 : 0.8} />
            <text x={210} y={i * gap + 30} textAnchor="middle" fill={a ? nd.c || "#A78BFA" : "#555"} fontSize="11" fontWeight="600" fontFamily="system-ui">{nd.l}</text>
          </g>
        );
      })}
    </svg>
  );
}

// 4. MATRIX — 2x2 quadrant grid, click quadrants
export function DiagMatrix({ data, step, setStep }) {
  const quads = data.nodes || []; // expects 4 items: TL, TR, BL, BR
  const W = 400, H = 240, hw = W / 2 - 20, hh = H / 2 - 16;
  const positions = [{ x: 10, y: 10 }, { x: W / 2 + 10, y: 10 }, { x: 10, y: H / 2 + 6 }, { x: W / 2 + 10, y: H / 2 + 6 }];
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W }}>
        {data.xLabel && <text x={W / 2} y={H - 2} textAnchor="middle" fill={S.dim} fontSize="8" fontFamily="system-ui">{data.xLabel}</text>}
        {data.yLabel && <text x={6} y={H / 2} textAnchor="middle" fill={S.dim} fontSize="8" fontFamily="system-ui" transform={`rotate(-90,6,${H / 2})`}>{data.yLabel}</text>}
        {quads.slice(0, 4).map((nd, i) => {
          const p = positions[i];
          const a = step === i;
          return (
            <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
              <rect x={p.x} y={p.y} width={hw} height={hh} rx={10} fill={a ? (nd.c || "#A78BFA") + "18" : "#131313"} stroke={a ? nd.c || "#A78BFA" : S.bdr} strokeWidth={a ? 1.5 : 0.8} />
              <text x={p.x + hw / 2} y={p.y + hh / 2 - 4} textAnchor="middle" fill={a ? nd.c || "#A78BFA" : S.mut} fontSize="11" fontWeight="600" fontFamily="system-ui">{nd.l}</text>
              {nd.sub && <text x={p.x + hw / 2} y={p.y + hh / 2 + 12} textAnchor="middle" fill={a ? (nd.c || "#888") + "99" : "#444"} fontSize="8" fontFamily="system-ui">{nd.sub}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// 5. PYRAMID — Top-down narrowing tiers, click tiers
export function DiagPyramid({ data, step, setStep }) {
  const tiers = data.nodes || [];
  const n = tiers.length;
  const H = n * 46 + 10, W = 360;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W }}>
      {tiers.map((nd, i) => {
        const w = 100 + ((W - 120) / Math.max(n - 1, 1)) * i;
        const x = (W - w) / 2;
        const a = step === i;
        return (
          <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
            <rect x={x} y={i * 46 + 4} width={w} height={36} rx={8} fill={a ? (nd.c || "#A78BFA") + "18" : "#131313"} stroke={a ? nd.c || "#A78BFA" : (nd.c || "#555") + "55"} strokeWidth={a ? 1.5 : 0.8} />
            <text x={W / 2} y={i * 46 + 26} textAnchor="middle" fill={a ? nd.c || "#A78BFA" : nd.c || S.dim} fontSize="11" fontWeight="600" fontFamily="system-ui">{nd.l}</text>
          </g>
        );
      })}
    </svg>
  );
}

// 6. BARS — Horizontal bars with optional labels, click to highlight
export function DiagBars({ data, step, setStep }) {
  const items = data.nodes || [];
  const maxV = Math.max(...items.map(d => d.v || 1));
  const H = items.length * 34 + 10, W = 420, barMax = W - 140;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W }}>
      {items.map((nd, i) => {
        const w = ((nd.v || 1) / maxV) * barMax;
        const a = step === i;
        return (
          <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
            <text x={5} y={i * 34 + 22} fill={a ? nd.c || "#A78BFA" : S.mut} fontSize="9" fontWeight="500" fontFamily="system-ui">{nd.l}</text>
            <rect x={110} y={i * 34 + 8} width={w} height={22} rx={4} fill={a ? (nd.c || "#A78BFA") + "33" : (nd.c || "#555") + "18"} stroke={a ? nd.c || "#A78BFA" : "transparent"} strokeWidth={a ? 1 : 0} />
            {nd.sub && <text x={115 + w + 6} y={i * 34 + 23} fill={a ? nd.c || "#A78BFA" : S.dim} fontSize="9" fontWeight="600" fontFamily="monospace">{nd.sub}</text>}
          </g>
        );
      })}
    </svg>
  );
}

// 7. CURVE — Line chart with optional info per point, click to step
export function DiagCurve({ data, step, setStep }) {
  const points = data.nodes || []; // {l, v (0-1), c}
  const n = points.length;
  const W = 420, H = 140, pad = 30;
  const xStep = (W - pad * 2) / Math.max(n - 1, 1);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H + 20}`} style={{ width: "100%", maxWidth: W }}>
        <line x1={pad} y1={pad} x2={pad} y2={H - pad + 5} stroke={S.bdr} strokeWidth={0.5} />
        <line x1={pad} y1={H - pad + 5} x2={W - pad} y2={H - pad + 5} stroke={S.bdr} strokeWidth={0.5} />
        {n > 1 && (
          <path d={points.map((p, i) => {
            const x = pad + i * xStep;
            const y = pad + (1 - (p.v || 0)) * (H - pad * 2);
            return (i === 0 ? "M" : "L") + x + " " + y;
          }).join(" ")} fill="none" stroke={data.lineColor || "#A78BFA"} strokeWidth={2.5} strokeLinejoin="round" />
        )}
        {points.map((p, i) => {
          const x = pad + i * xStep;
          const y = pad + (1 - (p.v || 0)) * (H - pad * 2);
          const a = step === i;
          return (
            <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
              <circle cx={x} cy={y} r={a ? 5 : 3} fill={a ? p.c || data.lineColor || "#A78BFA" : p.c || data.lineColor || "#A78BFA"} opacity={a ? 1 : 0.6} />
              <text x={x} y={H + 14} textAnchor="middle" fill={a ? S.txt : S.dim} fontSize="8" fontFamily="monospace">{p.l}</text>
            </g>
          );
        })}
      </svg>
      {step >= 0 && points[step]?.info && (
        <div style={{ padding: 8, borderRadius: 8, background: S.card, border: "1px solid " + S.bdr, marginTop: 6, fontSize: 11, color: "#BBB", lineHeight: 1.5 }}>{points[step].info}</div>
      )}
    </div>
  );
}

// 8. TREE — Hierarchical branches, click to highlight levels
export function DiagTree({ data, step }) {
  const nodes = data.nodes || []; // {x, y, w, h, l, c, lv, parent?}
  const edges = data.edges || []; // {from:[x,y], to:[x,y]}
  return (
    <svg viewBox={`0 0 ${data.w || 420} ${data.h || 135}`} style={{ width: "100%", maxWidth: data.w || 420 }}>
      {edges.map((e, i) => (
        <line key={i} x1={e.from[0]} y1={e.from[1]} x2={e.to[0]} y2={e.to[1]} stroke={S.bdr} />
      ))}
      {nodes.map((nd, i) => {
        const a = step === (nd.lv ?? i);
        return (
          <g key={i}>
            <rect x={nd.x} y={nd.y} width={nd.w || 80} height={nd.h || 28} rx={6} fill={a ? (nd.c || "#60A5FA") + "22" : "#131313"} stroke={a ? nd.c || "#60A5FA" : S.bdr} strokeWidth={a ? 1.5 : 0.8} />
            <text x={nd.x + (nd.w || 80) / 2} y={nd.y + (nd.h || 28) / 2 + 4} textAnchor="middle" fill={a ? nd.c || "#60A5FA" : S.dim} fontSize={nd.lv === 0 ? "10" : "9"} fontWeight={nd.lv === 0 ? "700" : "500"} fontFamily="system-ui">{nd.l}</text>
          </g>
        );
      })}
    </svg>
  );
}

// 9. CARDS — Side-by-side comparison cards, click to highlight
export function DiagCards({ data, step, setStep }) {
  const items = data.nodes || [];
  const n = items.length;
  const W = 420, cardW = Math.min(120, (W - 20) / n - 10);
  const pad = (W - n * (cardW + 10) + 10) / 2;
  return (
    <svg viewBox={`0 0 ${W} 90`} style={{ width: "100%", maxWidth: W }}>
      {items.map((nd, i) => {
        const x = pad + i * (cardW + 10);
        const a = step === i;
        return (
          <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
            <rect x={x} y={5} width={cardW} height={80} rx={10} fill={a ? (nd.c || "#60A5FA") + "18" : "#131313"} stroke={a ? nd.c || "#60A5FA" : S.bdr} strokeWidth={a ? 1.5 : 0.8} />
            <text x={x + cardW / 2} y={24} textAnchor="middle" fill={a ? nd.c || "#60A5FA" : S.mut} fontSize="11" fontWeight="700" fontFamily="system-ui">{nd.l}</text>
            {nd.sub && <text x={x + cardW / 2} y={42} textAnchor="middle" fill={a ? nd.c || "#60A5FA" : S.dim} fontSize="9" fontFamily="monospace">{nd.sub}</text>}
            {nd.pro && <text x={x + cardW / 2} y={58} textAnchor="middle" fill="#4ADE80" fontSize="8" fontFamily="system-ui">+ {nd.pro}</text>}
            {nd.con && <text x={x + cardW / 2} y={72} textAnchor="middle" fill="#EF4444" fontSize="8" fontFamily="system-ui">- {nd.con}</text>}
          </g>
        );
      })}
    </svg>
  );
}

// 10. STACKBAR — Stacked horizontal segments (decomposition), static
export function DiagStackbar({ data }) {
  const segs = data.nodes || [];
  const tot = segs.reduce((a, s) => a + (s.v || 1), 0);
  let cx = 30;
  return (
    <svg viewBox="0 0 440 90" style={{ width: "100%", maxWidth: 440 }}>
      {data.title && <text x={30} y={18} fill={S.mut} fontSize="9" fontFamily="system-ui">{data.title}</text>}
      {segs.map((s, i) => {
        const w = ((s.v || 1) / tot) * 380;
        const x = cx;
        cx += w;
        return (
          <g key={i}>
            <rect x={x} y={28} width={w} height={34} fill={s.c || "#555"} opacity={0.85} />
            {w > 24 && <text x={x + w / 2} y={49} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600" fontFamily="monospace">{s.v}%</text>}
            <text x={x + w / 2} y={78} textAnchor="middle" fill={s.c || "#555"} fontSize="8" fontFamily="system-ui">{s.l}</text>
          </g>
        );
      })}
    </svg>
  );
}

// 11. NETWORK — Nodes with connecting edges, click to highlight
export function DiagNetwork({ data, step, setStep }) {
  const nodes = data.nodes || []; // {x, y, l, c}
  const edges = data.edges || []; // {from: idx, to: idx}
  const W = data.w || 420, H = data.h || 160;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W }}>
        {edges.map((e, i) => {
          const from = nodes[e.from];
          const to = nodes[e.to];
          if (!from || !to) return null;
          const active = step === e.from || step === e.to;
          return <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={active ? (from.c || "#555") + "88" : S.bdr} strokeWidth={active ? 1.2 : 0.5} strokeDasharray={e.dash ? "4 3" : undefined} />;
        })}
        {nodes.map((nd, i) => {
          const a = step === i;
          const r = nd.r || 22;
          return (
            <g key={i} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
              <circle cx={nd.x} cy={nd.y} r={r} fill={a ? (nd.c || "#A78BFA") + "22" : "#131313"} stroke={a ? nd.c || "#A78BFA" : (nd.c || "#555") + "66"} strokeWidth={a ? 1.5 : 0.8} />
              <text x={nd.x} y={nd.y + 4} textAnchor="middle" fill={a ? nd.c || "#A78BFA" : S.dim} fontSize="9" fontWeight="600" fontFamily="system-ui">{nd.l}</text>
            </g>
          );
        })}
      </svg>
      {step >= 0 && nodes[step]?.info && (
        <div style={{ padding: 8, borderRadius: 8, background: S.card, border: "1px solid " + S.bdr, marginTop: 4, fontSize: 11, color: "#BBB", lineHeight: 1.5 }}>{nodes[step].info}</div>
      )}
    </div>
  );
}
