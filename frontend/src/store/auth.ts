import { api } from "@/api/axios";
import { create } from "zustand";

interface AuthStore {
  isAdmin: boolean;
  error: string | null;
  isLoading: boolean;

  checkAdminStatus: () => Promise<void>;
  reset: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAdmin: false,
  error: null,
  isLoading: false,

  checkAdminStatus: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.get("/admin/check");
      set({ isAdmin: Boolean(res.data.admin) });
    } catch (err: any) {
      set({
        isAdmin: false,
        error:
          err.response?.data?.message ||
          err.message ||
          "Failed to check admin status",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  reset: () => {
    set({ isAdmin: false, isLoading: false, error: null });
  },
}));
