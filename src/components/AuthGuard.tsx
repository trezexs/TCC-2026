import { Navigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export function useAuth() {
  const raw = sessionStorage.getItem("validate_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { username: string; name: string };
  } catch {
    return null;
  }
}

export function logout() {
  sessionStorage.removeItem("validate_user");
  try {
    signOut(auth);
  } catch {}
  window.location.href = "/login";
}

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
