import { S } from "../../data/theme";

export function D_Adstock({lam, setLam}) {
  const spend = [0,0,100,0,0,0,80,0,0,0,60,0];
  const ad = []; let carry = 0;
  for (let i = 0; i < 12; i++) { carry = spend[i] + carry * lam; ad.push(carry); }
  const mx = Math.max(...ad, 100);
  const W = 440, H = 150, pad = 25, xs = (W - pad * 2) / 11;
  return (
  <div>
    <svg viewBox={"0 0 " + W + " " + (H + 10)} style={{width:"100%",maxWidth:440}}>
    {spend.map((v, i) => { const x = pad + i * xs; const h = (v / mx) * (H - pad * 2); return v > 0 ? (<rect key={i} x={x - 7} y={pad + (H - pad * 2) - h} width={14} height={h} fill="#60A5FA22" stroke="#60A5FA44" rx={2}/>) : null; })}
    <path d={ad.map((v, i) => { const x = pad + i * xs; const y = pad + (H - pad * 2) * (1 - v / mx); return (i === 0 ? "M" : "L") + x + " " + y; }).join(" ")} fill="none" stroke="#2DD4BF" strokeWidth={2.5} strokeLinejoin="round"/>
    {ad.map((v, i) => (<circle key={i} cx={pad + i * xs} cy={pad + (H - pad * 2) * (1 - v / mx)} r={3} fill="#2DD4BF"/>))}
    {spend.map((_, i) => (<text key={i} x={pad + i * xs} y={H + 6} textAnchor="middle" fill="#555" fontSize="8" fontFamily="monospace">w{i + 1}</text>))}
    </svg>
    <div style={{display:"flex",alignItems:"center",gap:10,marginTop:6}}>
    <span style={{fontSize:10,color:S.mut,minWidth:55}}>Lambda</span>
    <input type="range" min={0} max={95} value={Math.round(lam * 100)} onChange={e => setLam(e.target.value / 100)} style={{flex:1,accentColor:"#2DD4BF"}}/>
    <span style={{fontSize:13,fontWeight:700,color:"#2DD4BF",fontFamily:"monospace",minWidth:36}}>{lam.toFixed(2)}</span>
    </div>
    <div style={{fontSize:10,color:S.dim,marginTop:3}}>
    {lam < 0.3 ? "Flash sale energy. Dies instantly." : lam < 0.6 ? "Mid-range. Social and display." : lam < 0.8 ? "Strong carryover. TV territory." : "Near-permanent. Brand / OOH."}
    </div>
  </div>
  );
}

export function D_Sat({K, n, setK, setN}) {
  const W = 440, H = 150, pad = 25;
  const pts = [];
  for (let i = 0; i <= 50; i++) {
  const sp = (i / 50) * 200;
  const r = Math.pow(sp, n) / (Math.pow(K, n) + Math.pow(sp, n));
  pts.push({x: pad + (i / 50) * (W - pad * 2), y: pad + (1 - r) * (H - pad * 2), sp: sp});
  }
  const hk = pts.find(c => c.sp >= K);
  return (
  <div>
    <svg viewBox={"0 0 " + W + " " + H} style={{width:"100%",maxWidth:440}}>
    <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke={S.bdr} strokeWidth={0.5}/>
    <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke={S.bdr} strokeWidth={0.5}/>
    {hk && (<rect x={hk.x} y={pad} width={W - pad - hk.x} height={H - pad * 2} fill="#EF444408"/>)}
    <path d={pts.map((c, i) => (i === 0 ? "M" : "L") + c.x + " " + c.y).join(" ")} fill="none" stroke="#A78BFA" strokeWidth={2.5}/>
    {hk && (<><line x1={hk.x} y1={hk.y} x2={hk.x} y2={H - pad} stroke="#A78BFA" strokeWidth={1} strokeDasharray="4 3"/><circle cx={hk.x} cy={hk.y} r={4} fill="#A78BFA"/><text x={hk.x} y={H - pad + 12} textAnchor="middle" fill="#A78BFA" fontSize="9" fontFamily="monospace">K={K}</text></>)}
    </svg>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:6}}>
    <div style={{display:"flex",alignItems:"center",gap:6}}>
      <span style={{fontSize:10,color:S.mut,minWidth:20}}>K</span>
      <input type="range" min={20} max={180} value={K} onChange={e => setK(+e.target.value)} style={{flex:1,accentColor:"#A78BFA"}}/>
      <span style={{fontSize:12,fontWeight:700,color:"#A78BFA",fontFamily:"monospace"}}>{K}</span>
    </div>
    <div style={{display:"flex",alignItems:"center",gap:6}}>
      <span style={{fontSize:10,color:S.mut,minWidth:20}}>n</span>
      <input type="range" min={5} max={40} value={Math.round(n * 10)} onChange={e => setN(e.target.value / 10)} style={{flex:1,accentColor:"#FB923C"}}/>
      <span style={{fontSize:12,fontWeight:700,color:"#FB923C",fontFamily:"monospace"}}>{n.toFixed(1)}</span>
    </div>
    </div>
  </div>
  );
}

export function D_Bayes({s}) {
  const g = (m, sd, h) => {
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const x = 30 + (i / 60) * 380;
    const v = -3 + (i / 60) * 6;
    const y = h - Math.exp(-0.5 * Math.pow((v - m) / sd, 2)) * (h * 0.6);
    pts.push(x + "," + y);
  }
  return pts.join(" ");
  };
  return (
  <svg viewBox="0 0 440 140" style={{width:"100%",maxWidth:420}}>
    <polyline points={g(0, 1.5, 120)} fill="none" stroke="#A78BFA" strokeWidth={s >= 0 ? 2 : 0.8} opacity={s >= 0 ? 1 : 0.3}/>
    {s >= 0 && (<text x={50} y={20} fill="#A78BFA" fontSize="9" fontFamily="system-ui">Prior: I think about 2x</text>)}
    <polyline points={g(0.8, 0.8, 120)} fill="none" stroke="#2DD4BF" strokeWidth={s >= 1 ? 2 : 0.8} opacity={s >= 1 ? 1 : 0.15}/>
    {s >= 1 && (<text x={300} y={20} fill="#2DD4BF" fontSize="9" fontFamily="system-ui">Data says about 2.8x</text>)}
    <polyline points={g(0.5, 0.6, 120)} fill="none" stroke="#FBBF24" strokeWidth={s >= 2 ? 3 : 0.8} opacity={s >= 2 ? 1 : 0.1}/>
    {s >= 2 && (<text x={200} y={135} textAnchor="middle" fill="#FBBF24" fontSize="9" fontFamily="system-ui">Posterior: about 2.5x (tighter)</text>)}
  </svg>
  );
}

export function D_Decomp() {
  const segs = [{l:"Base",v:42,c:"#525269"},{l:"Season",v:12,c:"#94A3B8"},{l:"TV",v:15,c:"#A78BFA"},{l:"Search",v:11,c:"#60A5FA"},{l:"Social",v:8,c:"#2DD4BF"},{l:"Display",v:4,c:"#FB923C"},{l:"Email",v:5,c:"#F472B6"},{l:"Promo",v:3,c:"#FBBF24"}];
  const tot = segs.reduce((a, s) => a + s.v, 0);
  let cx = 30;
  return (
  <svg viewBox="0 0 440 130" style={{width:"100%",maxWidth:440}}>
    <text x={30} y={18} fill={S.mut} fontSize="9" fontFamily="system-ui">Revenue decomposition</text>
    {segs.map((s, i) => { const w = (s.v / tot) * 380; const x = cx; cx += w; return (<g key={i}><rect x={x} y={28} width={w} height={34} fill={s.c} opacity={0.85}/>{w > 24 && (<text x={x + w / 2} y={49} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600" fontFamily="monospace">{s.v}%</text>)}<text x={x + w / 2} y={78} textAnchor="middle" fill={s.c} fontSize="8" fontFamily="system-ui">{s.l}</text></g>); })}
    <line x1={30} y1={95} x2={30 + (54 / tot) * 380} y2={95} stroke={S.dim} strokeWidth={0.5}/>
    <text x={30} y={108} fill={S.dim} fontSize="8" fontFamily="system-ui">Base+season (54%): without marketing</text>
    <line x1={30 + (54 / tot) * 380 + 4} y1={95} x2={410} y2={95} stroke="#2DD4BF" strokeWidth={0.5}/>
    <text x={30 + (54 / tot) * 380 + 4} y={108} fill="#2DD4BF" fontSize="8" fontFamily="system-ui">Incremental (46%): marketing drove this</text>
  </svg>
  );
}
