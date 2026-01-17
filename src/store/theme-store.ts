import { create } from "zustand";

type Theme = "light" | "dark";

type ThemeStore = {
  theme: Theme;
  toggleTheme: () => void;
};

const useThemeStore = create<ThemeStore>((set, get) => ({
  theme: (localStorage.getItem("theme") as Theme) || "light",

  toggleTheme: () => {
    const nextTheme = get().theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", nextTheme);
    set({ theme: nextTheme });
  },
}));

export default useThemeStore;
