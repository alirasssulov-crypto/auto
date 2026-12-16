import { create } from "zustand";
import { persist } from "zustand/middleware";

export const LANGS = ["ru", "en", "tj"] as const;
export type Lang = (typeof LANGS)[number];

type State = { lang: Lang; /** RU → EN → TJ → RU … */ next: () => void };

export const useLang = create<State>()(
  persist(
    (set, get) => ({
      lang: "ru",
      next: () => set({ lang: LANGS[(LANGS.indexOf(get().lang) + 1) % LANGS.length] }),
    }),
    { name: "abc-lang" },
  ),
);
