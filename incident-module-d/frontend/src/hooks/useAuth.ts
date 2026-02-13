import { create } from "zustand";
import api from "../utils/api";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuth = create<AuthState>((set: any) => ({
  user: {
    id: "mock-id",
    email: "test@test.com",
    name: "Incident Admin",
    role: "admin",
  },
  token: "mock-token",
  login: async (email: string, password: string) => {
    // Mock login
    set({ 
      user: { id: "mock-id", email: "test@test.com", name: "Incident Admin", role: "admin" }, 
      token: "mock-token" 
    });
  },
  logout: () => {
    set({ user: null, token: null });
  },
  checkAuth: async () => {
    // Always set mock user if not present
    set((state: AuthState) => {
      if (!state.user) {
        return {
          user: { id: "mock-id", email: "test@test.com", name: "Incident Admin", role: "admin" },
          token: "mock-token"
        };
      }
      return state;
    });
  },
}));
