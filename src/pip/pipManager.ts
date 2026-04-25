import { openDocumentPiP } from "./documentPiP";
import { openFallbackWindow } from "./fallbackWindow";

interface DocumentPictureInPicture {
  requestWindow(options?: { width?: number; height?: number }): Promise<Window>;
}

declare global {
  interface Window {
    documentPictureInPicture?: DocumentPictureInPicture;
  }
}

let pipWindow: Window | null = null;
let isOpening = false;

export function getPipWindow() {
  return pipWindow;
}

export async function openPiP() {
  if (pipWindow && !pipWindow.closed) {
    pipWindow.focus();
    return pipWindow;
  }

  if (isOpening) return;
  isOpening = true;

  try {
    const supportsDocPiP =
      !!window.documentPictureInPicture &&
      typeof window.documentPictureInPicture.requestWindow === "function";

    pipWindow =
      (supportsDocPiP ? await openDocumentPiP() : openFallbackWindow()) || null;

    if (!pipWindow) throw new Error("Failed to open PiP");

    const cleanup = () => {
      pipWindow = null;
      isOpening = false;
    };

    pipWindow.addEventListener("pagehide", cleanup);
    pipWindow.addEventListener("beforeunload", cleanup);

    isOpening = false;

    return pipWindow;
  } catch (e) {
    console.error(e);
    isOpening = false;
    return null;
  }
}

export function closePiP() {
  if (pipWindow && !pipWindow.closed) {
    pipWindow.close();
  }
}
