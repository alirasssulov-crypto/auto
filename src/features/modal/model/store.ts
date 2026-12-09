import { create } from "zustand";

export type ModalKind =
  | "book" | "offer" | "credit" | "express" | "callback"
  | "tradein" | "installment" | "lock" | "route" | "thanks";

type State = { kind: ModalKind | null; open: (k: ModalKind) => void; close: () => void };

export const useModal = create<State>((set) => ({
  kind: null,
  open: (kind) => set({ kind }),
  close: () => set({ kind: null }),
}));
