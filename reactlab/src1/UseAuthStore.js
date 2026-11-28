import { create } from "zustand";
import { supabase } from "./supabaseClient";

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthLoading: true,

  setAuthUser: (user) => set({ user, isAuthLoading: false }),

  signUp: async (name, email, password) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name: name.trim(), role: "member" },
        },
      });
      if (error) throw error;

      get().setAuthUser(data.session?.user ?? null);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message || "Sign up failed..." };
    }
  },

  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      get().setAuthUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message || "Sign in failed..." };
    }
  },

  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      get().setAuthUser(null);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message || "Sign out failed..." };
    }
  },
}));