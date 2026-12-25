import { create } from "zustand";
import type { AppView } from "../types/domain";

interface AppState {
  activeView: AppView;
  sidebarCollapsed: boolean;
  globalSearch: string;
  setActiveView: (view: AppView) => void;
  toggleSidebar: () => void;
  setGlobalSearch: (query: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeView: "overview",
  sidebarCollapsed: false,
  globalSearch: "",
  setActiveView: (activeView) => set({ activeView }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setGlobalSearch: (globalSearch) => set({ globalSearch }),
}));
