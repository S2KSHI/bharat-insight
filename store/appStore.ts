"use client";
import { create } from "zustand";

export type Department = "health" | "agriculture" | "education";
export type Role = "admin" | "viewer";

interface Settings {
  darkMode: boolean;
  compactRows: boolean;
  animations: boolean;
  showGridLines: boolean;
  autoRefresh: boolean;
  cacheData: boolean;
  showAiPanel: boolean;
}

interface AppState {
  // Tenant
  currentDept: Department;
  role: Role;
  setDept: (dept: Department) => void;
  setRole: (role: Role) => void;

  // Command palette
  cmdOpen: boolean;
  setCmdOpen: (open: boolean) => void;

  // Filters
  searchQuery: string;
  stateFilter: string;
  yearFilter: string;
  setSearchQuery: (q: string) => void;
  setStateFilter: (s: string) => void;
  setYearFilter: (y: string) => void;

  // AI Panel
  aiOpen: boolean;
  setAiOpen: (open: boolean) => void;
  aiResponse: string;
  aiThinking: boolean;
  setAiResponse: (r: string) => void;
  setAiThinking: (t: boolean) => void;
  appendAiResponse: (chunk: string) => void;
  clearAiResponse: () => void;

  // Settings
  settings: Settings;
  toggleSetting: (key: keyof Settings) => void;
}

export const departments = {
  health: {
    label: "Ministry of Health",
    icon: "🏥",
    color: "#3b82f6",
    accent: "#60a5fa",
    description: "Public Health Statistics",
  },
  agriculture: {
    label: "Ministry of Agriculture",
    icon: "🌾",
    color: "#22c55e",
    accent: "#4ade80",
    description: "Crop & Farm Data",
  },
  education: {
    label: "Ministry of Education",
    icon: "📚",
    color: "#FF9933",
    accent: "#FFB366",
    description: "Literacy & School Data",
  },
};

export const useAppStore = create<AppState>((set) => ({
  currentDept: "agriculture",
  role: "admin",
  setDept: (dept) => set({ currentDept: dept }),
  setRole: (role) => set({ role }),

  cmdOpen: false,
  setCmdOpen: (open) => set({ cmdOpen: open }),

  searchQuery: "",
  stateFilter: "",
  yearFilter: "",
  setSearchQuery: (q) => set({ searchQuery: q }),
  setStateFilter: (s) => set({ stateFilter: s }),
  setYearFilter: (y) => set({ yearFilter: y }),

  aiOpen: false,
  setAiOpen: (open) => set({ aiOpen: open }),
  aiResponse: "",
  aiThinking: false,
  setAiResponse: (r) => set({ aiResponse: r }),
  setAiThinking: (t) => set({ aiThinking: t }),
  appendAiResponse: (chunk) =>
    set((state) => ({ aiResponse: state.aiResponse + chunk })),
  clearAiResponse: () => set({ aiResponse: "", aiThinking: false }),

  // Settings with defaults
  settings: {
    darkMode: true,
    compactRows: false,
    animations: true,
    showGridLines: true,
    autoRefresh: false,
    cacheData: true,
    showAiPanel: true,
  },
  toggleSetting: (key) =>
    set((state) => ({
      settings: { ...state.settings, [key]: !state.settings[key] },
      // Sync aiOpen with showAiPanel toggle
      ...(key === "showAiPanel" ? { aiOpen: !state.settings.showAiPanel } : {}),
    })),
}));
