import { useMemo } from "react";
import { S } from "../../data/theme";

export function D_React({s}) {
  const p = [{l:"Think",x:140,y:40,c:"#A78BFA"},{l:"Act",x:300,y:140,c:"#2DD4BF"},{l:"Observe",x:140,y:240,c:"#FBBF24"}];
  return (<svg viewBox="0 0 440 290" style={{width:"100%",maxWidth:400}}>
  {p.map((n,i)=>{const a=s===i;return(<g key={i}><circle cx={n.x} cy={n.y} r={a?36:30} fill={a?n.c+"22":"#1a1a2e"} stroke={a?n.c:"#525269"} strokeWidth={a?2:1}/><text x={n.x} y={n.y+4} textAnchor="middle" fill={a?n.c:"#666"} fontSize="13" fontWeight="600" fontFamily="system-ui">{n.l}</text></g>)})}
  <text x="220" y="150" textAnchor="middle" fill="#444" fontSize="10" fontFamily="system-ui">loop</text>
  </svg>);
}

export function D_Plan({s}) {
  const st=[{l:"Plan",sub:"Opus",x:10,c:"#A78BFA"},{l:"Step 1",sub:"Haiku",x:110,c:"#2DD4BF"},{l:"Step 2",sub:"Haiku",x:210,c:"#2DD4BF"},{l:"Step 3",sub:"Sonnet",x:310,c:"#60A5FA"}];
  return (<svg viewBox="0 0 410 60" style={{width:"100%",maxWidth:400}}>
  {st.map((n,i)=>(<g key={i}><rect x={n.x} y={6} width={85} height={44} rx={8} fill={s>=i?n.c+"18":"#131313"} stroke={s>=i?n.c:"#333"} strokeWidth={s===i?1.5:0.8}/><text x={n.x+42} y={28} textAnchor="middle" fill={s>=i?n.c:"#555"} fontSize="11" fontWeight="600" fontFamily="system-ui">{n.l}</text><text x={n.x+42} y={42} textAnchor="middle" fill="#555" fontSize="8" fontFamily="system-ui">{n.sub}</text></g>))}
  </svg>);
}

export function D_Mem({s}) {
  const l=[{l:"Procedural",c:"#A78BFA",w:380},{l:"Semantic",c:"#60A5FA",w:300},{l:"Episodic",c:"#2DD4BF",w:220},{l:"Conversation",c:"#FBBF24",w:140}];
  return (<svg viewBox="0 0 420 210" style={{width:"100%",maxWidth:400}}>
  {l.map((n,i)=>{const x=(420-n.w)/2;const a=s===i;return(<g key={i}><rect x={x} y={i*50+5} width={n.w} height={40} rx={10} fill={a?n.c+"20":"#131313"} stroke={a?n.c:"#333"} strokeWidth={a?1.5:0.8}/><text x={210} y={i*50+30} textAnchor="middle" fill={a?n.c:"#555"} fontSize="12" fontWeight="600" fontFamily="system-ui">{n.l}</text></g>)})}
  </svg>);
}

export function D_Orch({m,setM}) {
  const ps=["hierarchical","pipeline","swarm"];
  return (<div>
  <div style={{display:"flex",gap:5,marginBottom:8,justifyContent:"center"}}>{ps.map(p=>(<div key={p} onClick={()=>setM(p)} style={{padding:"4px 12px",borderRadius:14,fontSize:10,cursor:"pointer",border:"1px solid "+(m===p?"#2DD4BF":S.bdr),color:m===p?"#2DD4BF":S.dim,background:m===p?"#2DD4BF12":"transparent"}}>{p}</div>))}</div>
  <svg viewBox="0 0 420 110" style={{width:"100%",maxWidth:400}}>
  {m==="hierarchical"&&(<g><rect x={170} y={5} width={80} height={32} rx={6} fill="#A78BFA22" stroke="#A78BFA"/><text x={210} y={25} textAnchor="middle" fill="#A78BFA" fontSize="10" fontWeight="600" fontFamily="system-ui">Supervisor</text>{[{x:20,l:"Research",c:"#2DD4BF"},{x:120,l:"Analyze",c:"#60A5FA"},{x:220,l:"Write",c:"#FB923C"},{x:320,l:"QA",c:"#4ADE80"}].map((w,i)=>(<g key={i}><line x1={210} y1={37} x2={w.x+40} y2={55} stroke={S.bdr}/><rect x={w.x} y={55} width={80} height={28} rx={6} fill={w.c+"15"} stroke={w.c+"44"}/><text x={w.x+40} y={73} textAnchor="middle" fill={w.c} fontSize="9" fontFamily="system-ui">{w.l}</text></g>))}</g>)}
  {m==="pipeline"&&(<g>{[{x:10,l:"Ingest",c:"#A78BFA"},{x:110,l:"Process",c:"#2DD4BF"},{x:210,l:"Analyze",c:"#60A5FA"},{x:310,l:"Output",c:"#4ADE80"}].map((n,i)=>(<g key={i}><rect x={n.x} y={30} width={85} height={40} rx={8} fill={n.c+"15"} stroke={n.c+"66"}/><text x={n.x+42} y={54} textAnchor="middle" fill={n.c} fontSize="11" fontWeight="600" fontFamily="system-ui">{n.l}</text></g>))}</g>)}
  {m==="swarm"&&(<g>{[{x:210,y:10,c:"#A78BFA"},{x:340,y:50,c:"#2DD4BF"},{x:290,y:95,c:"#60A5FA"},{x:130,y:95,c:"#FB923C"},{x:80,y:50,c:"#F472B6"}].map((n,i,a)=>(<g key={i}>{[1,2].map(o=>{const nx=a[(i+o)%a.length];return(<line key={o} x1={n.x} y1={n.y+12} x2={nx.x} y2={nx.y+12} stroke={S.bdr} strokeWidth={0.5} strokeDasharray="3 3"/>)})}<circle cx={n.x} cy={n.y+12} r={18} fill={n.c+"15"} stroke={n.c+"66"}/></g>))}</g>)}
  </svg>
  </div>);
}

export function D_Escal({th,setTh}) {
  const bars = useMemo(()=>{const b=[];for(let i=0;i<20;i++){b.push(Math.min(0.99,Math.random()*0.5+(i<5?0.1:i<15?0.4:0.7)))}return b.sort()},[]);
  const W=420,H=100,pad=20,bw=(W-pad*2)/20-2;
  return (<div>
  <svg viewBox={"0 0 "+W+" "+H} style={{width:"100%",maxWidth:420}}>
    <line x1={pad+th*(W-pad*2)} y1={4} x2={pad+th*(W-pad*2)} y2={H-4} stroke="#FBBF24" strokeWidth={1.5} strokeDasharray="4 3"/>
    {bars.map((b,i)=>{const x=pad+i*((W-pad*2)/20);const h=b*(H-20);return(<rect key={i} x={x} y={H-6-h} width={bw} height={h} rx={2} fill={b>=th?"#2DD4BF":"#EF4444"} opacity={0.6}/>)})}
  </svg>
  <div style={{display:"flex",alignItems:"center",gap:8,marginTop:4}}>
    <span style={{fontSize:10,color:S.mut,minWidth:60}}>Threshold</span>
    <input type="range" min={10} max={90} value={Math.round(th*100)} onChange={e=>setTh(e.target.value/100)} style={{flex:1,accentColor:"#FBBF24"}}/>
    <span style={{fontSize:12,fontWeight:700,color:"#FBBF24",fontFamily:"monospace"}}>{(th*100).toFixed(0)}%</span>
  </div>
  </div>);
}

export function D_SH({ph,setPh}) {
  const st=[{l:"Detect",c:"#EF4444",x:10},{l:"Diagnose",c:"#FBBF24",x:110},{l:"Repair",c:"#2DD4BF",x:220},{l:"Verify",c:"#4ADE80",x:330}];
  return (<svg viewBox="0 0 430 80" style={{width:"100%",maxWidth:420}}>
  {st.map((s,i)=>(<g key={i} onClick={()=>setPh(i)} style={{cursor:"pointer"}}><rect x={s.x} y={8} width={85} height={44} rx={8} fill={ph===i?s.c+"22":"#0C0C1A"} stroke={ph>=i?s.c:S.bdr} strokeWidth={ph===i?2:1}/><text x={s.x+42} y={34} textAnchor="middle" fill={ph>=i?s.c:S.dim} fontSize="11" fontWeight="600" fontFamily="system-ui">{s.l}</text></g>))}
  <path d="M390 52Q410 70 220 70Q30 70 10 52" fill="none" stroke="#EF444433" strokeWidth={1} strokeDasharray="4 3"/>
  </svg>);
}

export function D_Cost({sp,setSp}) {
  const tiers=[{l:"Frontier",p:100-sp,c:"#A78BFA",w:100},{l:"Mid-tier",p:sp*0.6,c:"#60A5FA",w:180},{l:"Small",p:sp*0.4,c:"#2DD4BF",w:280}];
  const cA=(10000*1000/1e6)*15;
  const cT=(10000*(100-sp)/100*1000/1e6)*15+(10000*sp*0.6/100*1000/1e6)*3+(10000*sp*0.4/100*1000/1e6)*0.25;
  return (<div>
  <svg viewBox="0 0 340 140" style={{width:"100%",maxWidth:340}}>
    {tiers.map((t,i)=>{const x=(340-t.w)/2;return(<g key={i}><rect x={x} y={i*46+4} width={t.w} height={36} rx={8} fill={t.c+"18"} stroke={t.c+"55"}/><text x={170} y={i*46+26} textAnchor="middle" fill={t.c} fontSize="11" fontWeight="600" fontFamily="system-ui">{t.l} {t.p.toFixed(0)}%</text></g>)})}
  </svg>
  <div style={{display:"flex",alignItems:"center",gap:8,marginTop:4}}>
    <span style={{fontSize:10,color:S.mut,minWidth:60}}>Delegated</span>
    <input type="range" min={0} max={95} value={sp} onChange={e=>setSp(+e.target.value)} style={{flex:1,accentColor:"#2DD4BF"}}/>
    <span style={{fontSize:12,fontWeight:700,color:"#2DD4BF",fontFamily:"monospace"}}>{sp}%</span>
  </div>
  <div style={{display:"flex",justifyContent:"space-between",marginTop:6,padding:"6px 10px",borderRadius:8,background:S.card,border:"1px solid "+S.bdr}}>
    <div><div style={{fontSize:8,color:S.dim}}>All-frontier</div><div style={{fontSize:14,fontWeight:700,color:"#EF4444",fontFamily:"monospace"}}>${cA.toFixed(2)}</div></div>
    <div><div style={{fontSize:8,color:S.dim}}>Tiered</div><div style={{fontSize:14,fontWeight:700,color:"#2DD4BF",fontFamily:"monospace"}}>${cT.toFixed(2)}</div></div>
    <div><div style={{fontSize:8,color:S.dim}}>Savings</div><div style={{fontSize:14,fontWeight:700,color:"#4ADE80",fontFamily:"monospace"}}>{((cA-cT)/cA*100).toFixed(0)}%</div></div>
  </div>
  </div>);
}

export function D_RAG({s,setS}) {
  const st=[{l:"Chunk",c:"#A78BFA"},{l:"Embed",c:"#C084FC"},{l:"Store",c:"#60A5FA"},{l:"Query",c:"#FBBF24"},{l:"Retrieve",c:"#2DD4BF"},{l:"Generate",c:"#4ADE80"}];
  const info=["Recursive with overlap is 80/20. Semantic 2-3x better but 10x harder.","Embedding model matters more than vector DB. Cohere embed-v3 beats ada-002.","HNSW for speed. Under 100K docs: exact search fine. pgvector if Postgres.","HyDE: fake answer then search similar docs. 30-50% lift over naive.","Retrieve 20, rerank to 5 with cross-encoder. Highest ROI addition.","Bad chunks means bad answers. Monitor with RAGAS."];
  return (<div>
  <svg viewBox="0 0 390 55" style={{width:"100%",maxWidth:390}}>
    {st.map((n,i)=>(<g key={i} onClick={()=>setS(i)} style={{cursor:"pointer"}}><rect x={i*65+2} y={4} width={58} height={42} rx={6} fill={s===i?n.c+"22":"#0C0C1A"} stroke={s===i?n.c:s>i?n.c+"44":S.bdr} strokeWidth={s===i?1.5:0.8}/><text x={i*65+31} y={30} textAnchor="middle" fill={s>=i?n.c:S.dim} fontSize="10" fontWeight="600" fontFamily="system-ui">{n.l}</text></g>))}
  </svg>
  {s>=0&&(<div style={{padding:8,borderRadius:8,background:S.card,border:"1px solid "+S.bdr,marginTop:6,fontSize:11,color:"#BBB",lineHeight:1.5}}>{info[s]}</div>)}
  </div>);
}

export function D_MCP({a,setA}) {
  const ps=[{id:"host",l:"Host",x:5,y:10,c:"#A78BFA"},{id:"client",l:"Client",x:5,y:60,c:"#C084FC"},{id:"server",l:"Server",x:160,y:10,c:"#2DD4BF"},{id:"tools",l:"Tools",x:300,y:10,c:"#FBBF24"},{id:"resources",l:"Resources",x:300,y:60,c:"#FB923C"}];
  const info={host:"App that wants AI tools. Creates MCP clients.",client:"Handles protocol. One client connects to many servers.",server:"You build these. About 100 lines TypeScript.",tools:"Functions: query_db(), create_invoice().",resources:"Data endpoints: company://docs/handbook."};
  return (<div>
  <svg viewBox="0 0 400 110" style={{width:"100%",maxWidth:400}}>
    {ps.map(p=>{const ac=a===p.id;return(<g key={p.id} onClick={()=>setA(p.id)} style={{cursor:"pointer"}}><rect x={p.x} y={p.y} width={90} height={38} rx={8} fill={ac?p.c+"22":"#0C0C1A"} stroke={ac?p.c:S.bdr} strokeWidth={ac?1.5:0.8}/><text x={p.x+45} y={p.y+24} textAnchor="middle" fill={ac?p.c:S.mut} fontSize="10" fontWeight="600" fontFamily="system-ui">{p.l}</text></g>)})}
  </svg>
  {a&&(<div style={{padding:8,borderRadius:8,background:S.card,border:"1px solid "+S.bdr,marginTop:4,fontSize:11,color:"#BBB",lineHeight:1.5}}>{info[a]}</div>)}
  </div>);
}
