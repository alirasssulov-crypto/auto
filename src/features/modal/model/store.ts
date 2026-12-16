import { create } from "zustand";

export type ModalKind =
  | "book" | "offer" | "credit" | "express" | "callback"
  | "tradein" | "installment" | "lock" | "route" | "thanks" | "details" | "taxi-calc" | "insurance-calc";

export type ModalPayload = {
  title?: string;
  image?: string;
  price?: string;
  lines?: string[];
  href?: string;
  fit?: "contain" | "cover";
  /** Для калькулятора такси: какое авто и какая вкладка открыты */
  carId?: string;
  tab?: "cost" | "income";
  /** Цена авто для кредитного калькулятора, ₽ */
  basePrice?: number;
  /** Какая страховка открыта в калькуляторе */
  insurance?: "osago" | "kasko";
};

type State = {
  kind: ModalKind | null;
  payload?: ModalPayload;
  open: (k: ModalKind, payload?: ModalPayload) => void;
  close: () => void;
};

export const useModal = create<State>((set) => ({
  kind: null,
  payload: undefined,
  open: (kind, payload) => set((s) => ({ kind, payload: payload ?? (kind === "thanks" ? undefined : s.payload) })),
  close: () => set({ kind: null, payload: undefined }),
}));
