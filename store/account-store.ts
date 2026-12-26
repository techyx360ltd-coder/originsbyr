import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AccountUser = {
  name: string;
  email: string;
  provider?: "email" | "google";
};

interface AccountState {
  user: AccountUser | null;
  isOpen: boolean;
  openAccount: () => void;
  closeAccount: () => void;
  signIn: (user: AccountUser) => void;
  signOut: () => void;
}

export const useAccountStore = create<AccountState>()(
  persist(
    (set) => ({
      user: null,
      isOpen: false,
      openAccount: () => set({ isOpen: true }),
      closeAccount: () => set({ isOpen: false }),
      signIn: (user) => set({ user, isOpen: true }),
      signOut: () => set({ user: null }),
    }),
    {
      name: "origins-by-r-account",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
