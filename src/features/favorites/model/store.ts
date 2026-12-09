import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = { ids: string[]; toggle: (id: string) => void };

// ключ вида "new:1" | "used:u1" | "taxi:t1"
export const useFavorites = create<State>()(
  persist(
    (set) => ({
      ids: ["new:1", "new:2", "used:u1", "used:u2", "taxi:t1", "taxi:t2"], // демо-данные
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id)
            ? s.ids.filter((x) => x !== id)
            : [...s.ids, id],
        })),
    }),
    { name: "abc-favorites" },
  ),
);
