import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { asyncStorage } from './storage';

// User data types
export interface UserData {
  email: string;
  fullName: string;
  mobileNumber: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

interface UserState {
  userData: UserData | null;
  user: User | null;
  token: string | null;
  setAuthData: (data: { token: string; userData?: UserData; user?: User }) => void;
  clearAuthData: () => void;
  isAuthenticated: () => boolean;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      userData: null,
      user: null,
      token: null,

      setAuthData: (data) => {
        set({
          token: data.token,
          userData: data.userData || null,
          user: data.user || null,
        });
      },

      clearAuthData: () => {
        set({
          token: null,
          userData: null,
          user: null,
        });
      },

      isAuthenticated: () => {
        const state = get();
        return !!state.token && !!state.userData;
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => asyncStorage),
      // Persist token, userData, and user so they survive app restarts
      // Token is also stored separately in AsyncStorage for axios interceptor
    }
  )
);
