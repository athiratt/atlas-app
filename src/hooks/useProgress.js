import { useState, useEffect, useCallback } from "react";
import { ld, sv } from "../utils/storage";

export function useProgress() {
  const [xp, setXp] = useState(0);
  const [prog, setProg] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const x = await ld("atlas-xp", 0);
      const p = await ld("atlas-prog", {});
      setXp(x);
      setProg(p);
      setLoaded(true);
    })();
  }, []);

  const addXP = useCallback((pts) => {
    setXp((p) => {
      const n = p + pts;
      sv("atlas-xp", n);
      return n;
    });
  }, []);

  const setProgress = useCallback((topic, data) => {
    setProg((p) => {
      const n = { ...p, [topic]: data };
      sv("atlas-prog", n);
      return n;
    });
  }, []);

  const level = Math.floor(xp / 100) + 1;

  return { xp, level, prog, loaded, addXP, setProgress };
}
