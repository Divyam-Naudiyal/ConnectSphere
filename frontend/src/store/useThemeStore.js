import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("connectsphere-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("connectsphere-theme", theme);
    set({ theme });
  },
}));
