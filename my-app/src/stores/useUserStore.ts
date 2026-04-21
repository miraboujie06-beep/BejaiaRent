import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserRole, HostStatus } from "@prisma/client";

// ============================================
// Store utilisateur - Zustand
// ============================================

interface UserState {
  // Préférences
  preferredLanguage: "fr" | "ar";
  preferredCurrency: string;
  
  // Notifications
  unreadNotifications: number;
  unreadMessages: number;
  
  // Actions
  setPreferredLanguage: (lang: "fr" | "ar") => void;
  setPreferredCurrency: (currency: string) => void;
  setUnreadNotifications: (count: number) => void;
  setUnreadMessages: (count: number) => void;
  incrementNotifications: () => void;
  incrementMessages: () => void;
  clearNotifications: () => void;
  clearMessages: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      // État initial
      preferredLanguage: "fr",
      preferredCurrency: "DZD",
      unreadNotifications: 0,
      unreadMessages: 0,
      
      // Actions
      setPreferredLanguage: (preferredLanguage) => set({ preferredLanguage }),
      
      setPreferredCurrency: (preferredCurrency) => set({ preferredCurrency }),
      
      setUnreadNotifications: (unreadNotifications) =>
        set({ unreadNotifications }),
      
      setUnreadMessages: (unreadMessages) => set({ unreadMessages }),
      
      incrementNotifications: () =>
        set((state) => ({
          unreadNotifications: state.unreadNotifications + 1,
        })),
      
      incrementMessages: () =>
        set((state) => ({
          unreadMessages: state.unreadMessages + 1,
        })),
      
      clearNotifications: () => set({ unreadNotifications: 0 }),
      
      clearMessages: () => set({ unreadMessages: 0 }),
    }),
    {
      name: "bejaia-rent-user",
    }
  )
);
