// store/uiStore.ts
import { create } from "zustand";

type UIState = {
  isSidebarOpen: boolean;
  showPanel: boolean;
  setSidebarOpen: (v: boolean) => void;
  setShowPanel: (v: boolean) => void;
};

type PanelStore = {
  showPanel: boolean;
  activeContentPanel: string | null;
  openPanel: (menuKey: string) => void;
  closePanel: () => void;
  togglePanel: (menuKey: string) => void;
};

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: false,
  showPanel: false,
  setShowPanel: (v) => set({ showPanel: v }),
  setSidebarOpen: (v) => set({ isSidebarOpen: v }),
}));

export const usePanelStore = create<PanelStore>((set, get) => ({
  showPanel: false,
  activeContentPanel: null,

  openPanel: (menuKey) => set({ showPanel: true, activeContentPanel: menuKey }),
  closePanel: () => set({ showPanel: false, activeContentPanel: null }),

  togglePanel: (menuKey) => {
    const { activeContentPanel, showPanel } = get();
    if (showPanel && activeContentPanel === menuKey) {
      set({ showPanel: false, activeContentPanel: null });
    } else {
      set({ showPanel: true, activeContentPanel: menuKey });
    }
  },
}));
