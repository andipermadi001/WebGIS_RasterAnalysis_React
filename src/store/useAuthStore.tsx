import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
  username: string;
  email: string;
  urlOriginaRaster?: string;
  role?: string;
  avatarUrl?: string;
};

type RasterUser = {
  url: string;
  userId: string;
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  rasterUser: RasterUser | null;
  setAuthenticated: (auth: boolean) => void;
  setUser: (user: User) => void;
  logout: () => void;

  setUrlOriginalRaster: (url: RasterUser) => void; // ✅ Tambahan
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      rasterUser: null,
      setAuthenticated: (auth) => set({ isAuthenticated: auth }),

      setUser: (user) => set({ user }),

      setUrlOriginalRaster: (rasterUser) => set({ rasterUser }),

      logout: () =>
        set({
          isAuthenticated: false,
          user: null,
          rasterUser: null, // ✅ reset rasterUser juga
        }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        rasterUser: state.rasterUser, // ✅ tambahkan ini
      }),
    }
  )
);
