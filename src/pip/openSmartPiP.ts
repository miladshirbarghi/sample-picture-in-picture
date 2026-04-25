import { openDocumentPiP } from "./documentPiP";
import { openFallbackWindow } from "./fallbackWindow";

export async function openSmartPiP() {
  const hasPiP = "documentPictureInPicture" in window;

  if (hasPiP) {
    return openDocumentPiP();
  }

  return openFallbackWindow();
}
