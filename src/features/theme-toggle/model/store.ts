import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";
type State = { theme: Theme; toggle: () => void };

const initial = (): Theme =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export const useTheme = create<State>()(
  persist(
    (set, get) => ({
      theme: initial(),
      toggle: () => set({ theme: get().theme === "dark" ? "light" : "dark" }),
    }),
    { name: "abc-theme" },
  ),
);
