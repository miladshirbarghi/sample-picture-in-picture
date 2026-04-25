import { createRoot } from "react-dom/client";
import PipContent from "../components/PipContent";

export function openFallbackWindow() {
  const win = window.open(
    "",
    "mini-player",
    "width=320,height=220,left=100,top=100",
  );

  if (!win) return;

  win.document.body.innerHTML = `<div id="app"></div>`;
  const container = win.document.getElementById("app");

  const root = createRoot(container!);
  root.render(<PipContent />);

  return win;
}
