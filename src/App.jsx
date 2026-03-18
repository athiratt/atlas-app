import { useState } from "react";
import { S } from "./data/theme";
import { useProgress } from "./hooks/useProgress";
import Header from "./components/Header";
import SearchDropdown from "./components/SearchDropdown";
import Breadcrumbs from "./components/Breadcrumbs";
import TopicPage from "./components/TopicPage";
import HomeView from "./views/HomeView";
import DomainView from "./views/DomainView";
import DisciplineView from "./views/DisciplineView";

export default function App() {
  const { xp, level, prog, loaded, addXP, setProgress } = useProgress();
  const [view, setView] = useState("home");
  const [selDom, setSelDom] = useState(null);
  const [selDisc, setSelDisc] = useState(null);
  const [selTopic, setSelTopic] = useState(null);

  const goHome = () => { setView("home"); setSelDom(null); setSelDisc(null); setSelTopic(null); };

  const handleSearch = (r) => {
    if (r.live) {
      setSelDom(r.dom); setSelDisc(r.disc); setSelTopic(r.topic); setView("topic");
    } else {
      setSelDom(r.dom); setSelDisc(r.disc); setView("disc");
    }
  };

  if (!loaded) return <div style={{ fontFamily: "system-ui", color: S.txt, background: S.bg, minHeight: "100vh", padding: 40, textAlign: "center" }}>Loading...</div>;

  return (
    <div style={{ fontFamily: "system-ui", color: S.txt, background: S.bg, minHeight: "100vh", padding: "14px 12px", borderRadius: 16 }}>
      <Header xp={xp} level={level} goHome={goHome} />
      <SearchDropdown onSelect={handleSearch} />

      {view !== "home" && (
        <Breadcrumbs
          selDom={selDom}
          selDisc={selDisc}
          goHome={goHome}
          goDomain={() => { setView("domain"); setSelDisc(null); setSelTopic(null); }}
          goDisc={() => { setView("disc"); setSelTopic(null); }}
        />
      )}

      {view === "home" && (
        <HomeView onSelect={(d) => { setSelDom(d); setView("domain"); }} />
      )}

      {view === "domain" && selDom && (
        <DomainView domain={selDom} onSelectDisc={(disc) => { setSelDisc(disc); setView("disc"); }} />
      )}

      {view === "disc" && selDisc && (
        <DisciplineView
          domain={selDom}
          discipline={selDisc}
          prog={prog}
          onSelectTopic={(t) => { setSelTopic(t); setView("topic"); }}
        />
      )}

      {view === "topic" && selTopic && (
        <TopicPage
          name={selTopic}
          onBack={() => { setView("disc"); setSelTopic(null); }}
          onXP={addXP}
          prog={prog[selTopic] || {}}
          setProg={setProgress}
        />
      )}
    </div>
  );
}
