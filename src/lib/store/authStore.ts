import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          // TODO: Implement actual authentication with Supabase
          // For now, mock authentication
          const mockUser: User = {
            id: '1',
            email,
            name: email.split('@')[0],
            preferences: {
              prayerCalculationMethod: 'MWL',
              language: 'en',
              theme: 'light',
              notifications: {
                prayer: true,
                suhoor: true,
                iftar: true,
                goals: true,
              },
            },
            createdAt: new Date(),
          };
          
          set({ user: mockUser, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      signup: async (email: string, password: string, name: string) => {
        set({ isLoading: true });
        try {
          // TODO: Implement actual signup with Supabase
          const mockUser: User = {
            id: '1',
            email,
            name,
            preferences: {
              prayerCalculationMethod: 'MWL',
              language: 'en',
              theme: 'light',
              notifications: {
                prayer: true,
                suhoor: true,
                iftar: true,
                goals: true,
              },
            },
            createdAt: new Date(),
          };
          
          set({ user: mockUser, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateUser: (userData: Partial<User>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
