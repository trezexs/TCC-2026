import { Navigate } from "react-router-dom";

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
  window.location.href = "/login";
}

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
