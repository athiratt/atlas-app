import { useState, useEffect, useRef } from "react";
import { S } from "../data/theme";
import C from "../data/topics";
import {
  D_React, D_Plan, D_Mem, D_Orch, D_Escal, D_SH, D_Cost, D_RAG, D_MCP,
  D_Adstock, D_Sat, D_Bayes, D_Decomp,
  D_Issue, D_Hypo, D_Strategy, D_Pricing,
  DiagFlow, DiagCycle, DiagLayers, DiagMatrix, DiagPyramid, DiagBars, DiagCurve, DiagTree, DiagCards, DiagStackbar, DiagNetwork,
} from "./diagrams";

export default function TopicPage({ name, onBack, onXP, prog, setProg }) {
  const c = C[name];
  if (!c) return null;
  const [tab, setTab] = useState("learn");
  const [ds, setDs] = useState(0);
  const [orchM, setOrchM] = useState("hierarchical");
  const [escTh, setEscTh] = useState(0.65);
  const [shPh, setShPh] = useState(0);
  const [costSp, setCostSp] = useState(70);
  const [ragS, setRagS] = useState(-1);
  const [mcpA, setMcpA] = useState(null);
  const [lam, setLam] = useState(0.7);
  const [satK, setSatK] = useState(80);
  const [satN, setSatN] = useState(1.5);
  const [bayS, setBayS] = useState(0);
  const [issS, setIssS] = useState(0);
  const [hypoS, setHypoS] = useState(0);
  const [stratS, setStratS] = useState(0);
  const [priceS, setPriceS] = useState(0);
  const [sPick, setSPick] = useState(prog?.sp ?? null);
  const [cPick, setCPick] = useState(prog?.cp ?? null);
  const [flip, setFlip] = useState(-1);
  const tmr = useRef(null);

  useEffect(() => {
    if (tab === "learn" && ["react", "planexec", "memory", "bayesian", "issue", "hypo", "strategy", "pricing"].includes(c.diag)) {
      let i = 0;
      const mod = c.diag === "memory" ? 4 : c.diag === "strategy" ? 4 : 3;
      tmr.current = setInterval(() => { setDs(i % mod); i++; }, 1800);
      return () => clearInterval(tmr.current);
    }
  }, [tab, c.diag]);

  useEffect(() => {
    if (!prog?.bv) { const p = { ...prog, bv: true }; setProg(name, p); onXP(10); }
  }, []);

  const tabs = [{ id: "learn", l: "Learn" }, { id: "compare", l: "Compare" }, { id: "play", l: "Play" }, { id: "prove", l: "Prove" }, { id: "flash", l: "Cards" }];

  const renderDiag = () => {
    if (c.diag === "react") return <div onClick={() => setDs(p => (p + 1) % 3)}><D_React s={ds} /></div>;
    if (c.diag === "planexec") return <div onClick={() => setDs(p => (p + 1) % 4)}><D_Plan s={ds} /></div>;
    if (c.diag === "memory") return <div onClick={() => setDs(p => (p + 1) % 4)}><D_Mem s={ds} /></div>;
    if (c.diag === "orch") return <D_Orch m={orchM} setM={setOrchM} />;
    if (c.diag === "escal") return <D_Escal th={escTh} setTh={setEscTh} />;
    if (c.diag === "selfheal") return <D_SH ph={shPh} setPh={setShPh} />;
    if (c.diag === "cost") return <D_Cost sp={costSp} setSp={setCostSp} />;
    if (c.diag === "rag") return <D_RAG s={ragS} setS={setRagS} />;
    if (c.diag === "mcp") return <D_MCP a={mcpA} setA={setMcpA} />;
    if (c.diag === "adstock") return <D_Adstock lam={lam} setLam={setLam} />;
    if (c.diag === "saturation") return <D_Sat K={satK} n={satN} setK={setSatK} setN={setSatN} />;
    if (c.diag === "bayesian") return <div onClick={() => setDs(p => (p + 1) % 3)}><D_Bayes s={ds} /><div style={{ fontSize: 9, color: S.dim, textAlign: "center", marginTop: 4 }}>tap: prior / data / posterior</div></div>;
    if (c.diag === "decomp") return <D_Decomp />;
    if (c.diag === "issue") return <div onClick={() => setDs(p => (p + 1) % 3)}><D_Issue s={ds} /><div style={{ fontSize: 9, color: S.dim, textAlign: "center", marginTop: 4 }}>tap to highlight levels</div></div>;
    if (c.diag === "hypo") return <div onClick={() => setDs(p => (p + 1) % 3)}><D_Hypo s={ds} /><div style={{ fontSize: 9, color: S.dim, textAlign: "center", marginTop: 4 }}>tap: answer / arguments / evidence</div></div>;
    if (c.diag === "strategy") return <div onClick={() => setDs(p => (p + 1) % 4)}><D_Strategy s={ds} /><div style={{ fontSize: 9, color: S.dim, textAlign: "center", marginTop: 4 }}>tap through the 4 questions</div></div>;
    if (c.diag === "pricing") return <div onClick={() => setDs(p => (p + 1) % 3)}><D_Pricing s={ds} /><div style={{ fontSize: 9, color: S.dim, textAlign: "center", marginTop: 4 }}>tap to compare models</div></div>;
    // Template diagrams
    const dd = c.diagData;
    if (!dd) return null;
    const tpl = {
      flow: () => <DiagFlow data={dd} step={ds} setStep={setDs} />,
      cycle: () => <DiagCycle data={dd} step={ds} setStep={setDs} />,
      layers: () => <DiagLayers data={dd} step={ds} setStep={setDs} />,
      matrix: () => <DiagMatrix data={dd} step={ds} setStep={setDs} />,
      pyramid: () => <DiagPyramid data={dd} step={ds} setStep={setDs} />,
      bars: () => <DiagBars data={dd} step={ds} setStep={setDs} />,
      curve: () => <DiagCurve data={dd} step={ds} setStep={setDs} />,
      tree: () => <DiagTree data={dd} step={ds} />,
      cards: () => <DiagCards data={dd} step={ds} setStep={setDs} />,
      stackbar: () => <DiagStackbar data={dd} />,
      network: () => <DiagNetwork data={dd} step={ds} setStep={setDs} />,
    };
    const render = tpl[c.diag];
    if (render) {
      const mod = dd.steps || dd.nodes?.length || 3;
      return <div onClick={() => setDs(p => (p + 1) % mod)}>{render()}{dd.hint && <div style={{ fontSize: 9, color: S.dim, textAlign: "center", marginTop: 4 }}>{dd.hint}</div>}</div>;
    }
    return null;
  };

  return (
    <div>
      <div onClick={onBack} style={{ fontSize: 11, color: S.mut, cursor: "pointer", marginBottom: 12, fontFamily: "monospace" }}>{"<-"} back</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: S.txt, letterSpacing: "-0.5px", marginBottom: 4 }}>{name}</div>
      <div style={{ fontSize: 12, color: "#2DD4BF", fontStyle: "italic", marginBottom: 14, lineHeight: 1.5 }}>{c.hook}</div>
      <div style={{ display: "flex", gap: 0, marginBottom: 18, borderBottom: "1px solid " + S.bdr, overflowX: "auto" }}>
        {tabs.map(t => (<div key={t.id} onClick={() => setTab(t.id)} style={{ padding: "7px 12px", fontSize: 10, fontWeight: tab === t.id ? 600 : 400, cursor: "pointer", color: tab === t.id ? S.txt : S.dim, borderBottom: tab === t.id ? "2px solid #2DD4BF" : "2px solid transparent", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.5px" }}>{t.l}</div>))}
      </div>

      {tab === "learn" && (
        <div>
          <div style={{ background: S.card, borderRadius: 12, padding: "14px 10px", marginBottom: 16, border: "1px solid " + S.bdr }}>{renderDiag()}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {c.secs.map((s, i) => (<div key={i} style={{ padding: "10px 12px", borderRadius: 10, background: S.card, border: "1px solid " + S.bdr, borderLeft: "3px solid " + s.c }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: s.c, marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.t}</div>
              <div style={{ fontSize: 12, lineHeight: 1.65, color: "#BBBBD0" }}>{s.x}</div>
            </div>))}
          </div>
        </div>
      )}

      {tab === "compare" && c.cmp && (
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: S.txt, marginBottom: 10 }}>This vs {c.cmp.vs}</div>
          <div style={{ borderRadius: 10, overflow: "hidden", border: "1px solid " + S.bdr }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", background: "#1A1A36" }}>
              <div style={{ padding: "6px 10px", fontSize: 9, fontWeight: 600, color: S.dim }}>Dimension</div>
              <div style={{ padding: "6px 10px", fontSize: 9, fontWeight: 600, color: "#2DD4BF" }}>This</div>
              <div style={{ padding: "6px 10px", fontSize: 9, fontWeight: 600, color: "#FB923C" }}>{c.cmp.vs}</div>
            </div>
            {c.cmp.rows.map((r, i) => (<div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", background: i % 2 === 0 ? S.card : "#0F0F24", borderTop: "1px solid " + S.bdr }}>
              <div style={{ padding: "6px 10px", fontSize: 10, color: S.mut, fontWeight: 500 }}>{r[0]}</div>
              <div style={{ padding: "6px 10px", fontSize: 10, color: "#BBB" }}>{r[1]}</div>
              <div style={{ padding: "6px 10px", fontSize: 10, color: "#999" }}>{r[2]}</div>
            </div>))}
          </div>
        </div>
      )}

      {tab === "play" && c.scen && (
        <div>
          <div style={{ padding: 12, borderRadius: 10, background: S.card, border: "1px solid " + S.bdr, marginBottom: 12 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: S.dim, marginBottom: 3, textTransform: "uppercase" }}>Situation</div>
            <div style={{ fontSize: 11, lineHeight: 1.6, color: "#BBBBD0" }}>{c.scen.s}</div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: S.txt, marginBottom: 10 }}>{c.scen.q}</div>
          {c.scen.opts.map((o, i) => {
            const pk = sPick === i; const rv = sPick !== null;
            let bg = S.card, bd = S.bdr;
            if (rv && o.b) { bg = "#2DD4BF12"; bd = "#2DD4BF"; } else if (pk && !o.b) { bg = "#EF444412"; bd = "#EF4444"; }
            return (<div key={i} onClick={() => { if (rv) return; setSPick(i); onXP(o.p); setProg(name, { ...prog, sp: i }); }}
              style={{ padding: 10, borderRadius: 10, background: bg, border: "1px solid " + bd, cursor: rv ? "default" : "pointer", marginBottom: 5 }}>
              <div style={{ fontSize: 11, color: S.txt, fontWeight: pk ? 600 : 400 }}>{o.t}</div>
              {rv && (<div style={{ marginTop: 5, fontSize: 10, lineHeight: 1.5, color: "#9999B8" }}><span style={{ fontWeight: 700, color: o.b ? "#2DD4BF" : "#FB923C", fontFamily: "monospace" }}>+{o.p}xp</span> {o.f}</div>)}
            </div>);
          })}
        </div>
      )}

      {tab === "prove" && c.chal && (
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: S.txt, marginBottom: 8 }}>{c.chal.p}</div>
          <pre style={{ padding: 10, borderRadius: 10, background: S.card, border: "1px solid " + S.bdr, fontSize: 10, lineHeight: 1.6, color: "#999", overflowX: "auto", whiteSpace: "pre-wrap", fontFamily: "monospace", marginBottom: 12 }}>{c.chal.code}</pre>
          {c.chal.opts.map((o, i) => {
            const pk = cPick === i; const rv = cPick !== null;
            let bg = S.card, bd = S.bdr;
            if (rv && o.c) { bg = "#2DD4BF12"; bd = "#2DD4BF"; } else if (pk && !o.c) { bg = "#EF444412"; bd = "#EF4444"; }
            return (<div key={i} onClick={() => { if (rv) return; setCPick(i); onXP(o.c ? 50 : 0); setProg(name, { ...prog, cp: i }); }}
              style={{ padding: 10, borderRadius: 10, background: bg, border: "1px solid " + bd, cursor: rv ? "default" : "pointer", marginBottom: 5 }}>
              <div style={{ fontSize: 11, color: S.txt }}>{o.t}</div>
              {rv && !o.c && o.w && (<div style={{ marginTop: 3, fontSize: 10, color: "#EF4444" }}>{o.w}</div>)}
              {rv && o.c && (<div style={{ marginTop: 3, fontSize: 10, color: "#2DD4BF", fontWeight: 600 }}>+50xp correct</div>)}
            </div>);
          })}
        </div>
      )}

      {tab === "flash" && c.flash && (
        <div>
          <div style={{ fontSize: 11, color: S.mut, marginBottom: 10 }}>Tap to flip. {c.flash.length} cards.</div>
          {c.flash.map((f, i) => (<div key={i} onClick={() => setFlip(flip === i ? -1 : i)}
            style={{ padding: 12, borderRadius: 10, background: S.card, border: "1px solid " + (flip === i ? "#2DD4BF" : S.bdr), cursor: "pointer", marginBottom: 6, minHeight: 50 }}>
            {flip !== i ? (
              <div><div style={{ fontSize: 9, fontWeight: 600, color: "#A78BFA", textTransform: "uppercase" }}>Q</div><div style={{ fontSize: 12, color: S.txt, lineHeight: 1.4 }}>{f.q}</div></div>
            ) : (
              <div><div style={{ fontSize: 9, fontWeight: 600, color: "#2DD4BF", textTransform: "uppercase" }}>A</div><div style={{ fontSize: 12, color: "#BBBBD0", lineHeight: 1.4 }}>{f.a}</div></div>
            )}
          </div>))}
        </div>
      )}
    </div>
  );
}
