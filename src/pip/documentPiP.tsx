import { createRoot } from "react-dom/client";
import PipContent from "../components/PipContent";

export async function openDocumentPiP() {
  if (!window.documentPictureInPicture) return;

  const pipWindow = await window.documentPictureInPicture.requestWindow({
    width: 320,
    height: 220,
  });

  const container = pipWindow.document.createElement("div");
  pipWindow.document.body.appendChild(container);

  const root = createRoot(container);
  root.render(<PipContent />);

  pipWindow.addEventListener("pagehide", () => {
    root.unmount();
  });

  return pipWindow;
}
