import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isProfileOpen: false,

      setUser: (userData) => set({ user: userData }),

      updateUser: (updates) =>
        set((state) => ({
          user: { ...state.user, ...updates },
        })),

      logout: () => set({ user: null }),

      getUser: () => get().user,

      openProfile: () => set({ isProfileOpen: true }),
      closeProfile: () => set({ isProfileOpen: false }),
      toggleProfile: () =>
        set((state) => ({ isProfileOpen: !state.isProfileOpen })),
    }),
    {
      name: "auth-storage",
    }
  )
);

export default useAuthStore;
