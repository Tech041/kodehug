import { create } from "zustand";

type State = {
  menuOpen: boolean;
  bannerOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  closeBanner: () => void;
};

export const useAppStore = create<State>((set) => ({
  menuOpen: false,
  bannerOpen: true,
  toggleMenu: () => set((s) => ({ menuOpen: !s.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),
  closeBanner: () => set({ bannerOpen: false }),
}));
