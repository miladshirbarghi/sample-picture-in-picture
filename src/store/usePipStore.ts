import { create } from "zustand";

type PipState = {
  isPipActive: boolean;
  isOpeningPip: boolean;
  setPipActive: (v: boolean) => void;
  setOpeningPip: (v: boolean) => void;
};

export const usePipStore = create<PipState>((set) => ({
  isPipActive: false,
  isOpeningPip: false,

  setPipActive: (v) => set({ isPipActive: v }),
  setOpeningPip: (v) => set({ isOpeningPip: v }),
}));
