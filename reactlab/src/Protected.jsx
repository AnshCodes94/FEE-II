import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "./UseAuthStore";

export function Protected() {
  const user = useAuthStore((state) => state.user);
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);

  if (isAuthLoading) return <p>Checking session...</p>;

  return user ? <Outlet /> : <Navigate to="/signin" replace />;
}