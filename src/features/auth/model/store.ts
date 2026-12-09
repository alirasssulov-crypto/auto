import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  phone: string | null;
  login: (phone: string) => void;
  logout: () => void;
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      phone: null,
      login: (phone) => set({ phone }),
      logout: () => set({ phone: null }),
    }),
    { name: "abc-auth" },
  ),
);
