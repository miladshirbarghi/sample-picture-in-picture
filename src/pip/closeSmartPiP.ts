let pipWindow: Window | null = null;

export function setPipWindow(win: Window) {
  pipWindow = win;
}

export default function closeSmartPiP() {
  if (pipWindow && !pipWindow.closed) {
    pipWindow.close();
  }
}
