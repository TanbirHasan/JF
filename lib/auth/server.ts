// lib/auth/store.ts
import { create } from "zustand";

interface User {
  username: string;
  email: string;
  phone_number: string;
  country: string;
  is_email_verified: boolean;
}

interface AuthState {
  user: User | null;
  setUser: (u: User | null) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,

  setUser: (u) => set({ user: u }),

  clearUser: () => set({ user: null }),
}));
