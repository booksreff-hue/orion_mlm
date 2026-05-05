import { create } from 'zustand';
import type { Member, AuthState, Role } from '@/types';

interface AuthStore extends AuthState {
  login: (user: Member, token: string, sessionId: string) => void;
  logout: () => void;
  setUser: (user: Member) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  sessionId: null,

  login: (user: Member, token: string, sessionId: string) => {
    set({
      user,
      accessToken: token,
      isAuthenticated: true,
      sessionId,
    });
  },

  logout: () => {
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      sessionId: null,
    });
  },

  setUser: (user: Member) => {
    set({ user });
  },
}));

export const isAdmin = (): boolean => {
  return useAuthStore.getState().user?.role === 'admin';
};

export const getUserRole = (): Role | null => {
  return useAuthStore.getState().user?.role ?? null;
};

export const getCurrentUserId = (): string | null => {
  return useAuthStore.getState().user?.id ?? null;
};