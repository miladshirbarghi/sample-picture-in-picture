import { useEffect } from "react";
import { openPiP, getPipWindow } from "./pip/pipManager";

export default function App() {
  useEffect(() => {
    const handler = () => {
      const win = getPipWindow();

      if (document.visibilityState === "hidden") {
        if (!win || win.closed) openPiP();
      }
    };

    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <button onClick={openPiP}>Open Mini Dashboard</button>
    </div>
  );
}
