import { useEffect } from "react";
import { toast } from "react-toastify";
import { supabase } from "./supabaseClient";
import { useAuthStore } from "./UseAuthStore";

export function AuthSessionInitializer() {
  useEffect(() => {
    let active = true;
    let receivedAuthEvent = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      receivedAuthEvent = true;
      useAuthStore.getState().setAuthUser(session?.user ?? null);
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active || receivedAuthEvent) return;
        if (error) throw error;
        useAuthStore.getState().setAuthUser(data.session?.user ?? null);
      })
      .catch((error) => {
        if (!active || receivedAuthEvent) return;
        toast.error(error.message || "Could not restore your session.");
        useAuthStore.getState().setAuthUser(null);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return null;
}