import { S } from "../../data/theme";

export function D_Issue({s}) {
  const nodes = [
  {x:180,y:5,w:100,h:28,l:"Margins declining",c:"#60A5FA",lv:0},
  {x:40,y:55,w:90,h:24,l:"Revenue down?",c:"#2DD4BF",lv:1},
  {x:230,y:55,w:90,h:24,l:"Costs up?",c:"#FB923C",lv:1},
  {x:5,y:100,w:60,h:22,l:"Volume",c:"#2DD4BF",lv:2},
  {x:75,y:100,w:50,h:22,l:"Price",c:"#2DD4BF",lv:2},
  {x:135,y:100,w:45,h:22,l:"Mix",c:"#2DD4BF",lv:2},
  {x:200,y:100,w:58,h:22,l:"COGS",c:"#FB923C",lv:2},
  {x:268,y:100,w:55,h:22,l:"Opex",c:"#FB923C",lv:2},
  {x:333,y:100,w:60,h:22,l:"One-off",c:"#FB923C",lv:2},
  ];
  return (
  <svg viewBox="0 0 420 135" style={{width:"100%",maxWidth:420}}>
    <line x1={230} y1={33} x2={85} y2={55} stroke={S.bdr}/>
    <line x1={230} y1={33} x2={275} y2={55} stroke={S.bdr}/>
    <line x1={85} y1={79} x2={35} y2={100} stroke={S.bdr}/><line x1={85} y1={79} x2={100} y2={100} stroke={S.bdr}/><line x1={85} y1={79} x2={157} y2={100} stroke={S.bdr}/>
    <line x1={275} y1={79} x2={229} y2={100} stroke={S.bdr}/><line x1={275} y1={79} x2={295} y2={100} stroke={S.bdr}/><line x1={275} y1={79} x2={363} y2={100} stroke={S.bdr}/>
    {nodes.map((n,i)=>{const a=s===n.lv;return(<g key={i}><rect x={n.x} y={n.y} width={n.w} height={n.h} rx={6} fill={a?n.c+"22":"#131313"} stroke={a?n.c:S.bdr} strokeWidth={a?1.5:0.8}/><text x={n.x+n.w/2} y={n.y+n.h/2+4} textAnchor="middle" fill={a?n.c:S.dim} fontSize={n.lv===0?"10":"9"} fontWeight={n.lv===0?"700":"500"} fontFamily="system-ui">{n.l}</text></g>)})}
  </svg>
  );
}

export function D_Hypo({s}) {
  const layers = [
  {y:10,h:36,w:160,l:"Answer",sub:"Churn driven by cohort quality",c:"#A78BFA"},
  {y:56,h:30,w:280,l:"Supporting arguments",sub:"H1: acquisition source / H2: onboarding / H3: pricing",c:"#60A5FA"},
  {y:96,h:26,w:380,l:"Evidence",sub:"Data analysis, interviews, benchmarks",c:"#2DD4BF"},
  ];
  return (
  <svg viewBox="0 0 420 135" style={{width:"100%",maxWidth:420}}>
    {layers.map((n,i)=>{const x=(420-n.w)/2;const a=s===i;return(<g key={i}><rect x={x} y={n.y} width={n.w} height={n.h} rx={8} fill={a?n.c+"22":"#131313"} stroke={a?n.c:S.bdr} strokeWidth={a?1.5:0.8}/><text x={210} y={n.y+14} textAnchor="middle" fill={a?n.c:S.dim} fontSize="10" fontWeight="700" fontFamily="system-ui">{n.l}</text><text x={210} y={n.y+n.h-6} textAnchor="middle" fill={a?n.c+"99":"#444"} fontSize="8" fontFamily="system-ui">{n.sub}</text></g>)})}
    <text x={210} y={132} textAnchor="middle" fill={S.dim} fontSize="8" fontFamily="system-ui">top-down: answer first, proof second</text>
  </svg>
  );
}

export function D_Strategy({s}) {
  const qs = [
  {l:"Where to play?",sub:"Use cases, BUs, markets",c:"#60A5FA",x:10},
  {l:"How to win?",sub:"Build/buy, central/embed",c:"#A78BFA",x:110},
  {l:"What capabilities?",sub:"People, process, tech",c:"#2DD4BF",x:210},
  {l:"What systems?",sub:"OKRs, governance",c:"#FBBF24",x:310},
  ];
  return (
  <svg viewBox="0 0 420 70" style={{width:"100%",maxWidth:420}}>
    {qs.map((q,i)=>{const a=s===i;return(<g key={i}>
    {i>0&&(<line x1={qs[i-1].x+88} y1={30} x2={q.x+2} y2={30} stroke={s>=i?q.c:S.bdr} strokeWidth={1}/>)}
    <rect x={q.x} y={6} width={88} height={48} rx={8} fill={a?q.c+"22":"#131313"} stroke={a?q.c:S.bdr} strokeWidth={a?1.5:0.8}/>
    <text x={q.x+44} y={26} textAnchor="middle" fill={a?q.c:S.dim} fontSize="9" fontWeight="700" fontFamily="system-ui">{q.l}</text>
    <text x={q.x+44} y={42} textAnchor="middle" fill={a?q.c+"88":"#444"} fontSize="7" fontFamily="system-ui">{q.sub}</text>
    </g>)})}
  </svg>
  );
}

export function D_Pricing({s}) {
  const models = [
  {l:"Hourly",sub:"$200/hr",pro:"Simple",con:"Caps upside",c:"#94A3B8",x:10},
  {l:"Retainer",sub:"$15K/mo",pro:"Predictable",con:"Expects availability",c:"#60A5FA",x:150},
  {l:"Value-based",sub:"10% of impact",pro:"Uncapped",con:"Needs clear ROI",c:"#4ADE80",x:290},
  ];
  return (
  <svg viewBox="0 0 420 90" style={{width:"100%",maxWidth:420}}>
    {models.map((m,i)=>{const a=s===i;return(<g key={i}>
    <rect x={m.x} y={5} width={120} height={80} rx={10} fill={a?m.c+"18":"#131313"} stroke={a?m.c:S.bdr} strokeWidth={a?1.5:0.8}/>
    <text x={m.x+60} y={24} textAnchor="middle" fill={a?m.c:S.mut} fontSize="12" fontWeight="700" fontFamily="system-ui">{m.l}</text>
    <text x={m.x+60} y={40} textAnchor="middle" fill={a?m.c:S.dim} fontSize="10" fontFamily="monospace">{m.sub}</text>
    <text x={m.x+60} y={58} textAnchor="middle" fill="#4ADE80" fontSize="8" fontFamily="system-ui">+ {m.pro}</text>
    <text x={m.x+60} y={72} textAnchor="middle" fill="#EF4444" fontSize="8" fontFamily="system-ui">- {m.con}</text>
    </g>)})}
  </svg>
  );
}
