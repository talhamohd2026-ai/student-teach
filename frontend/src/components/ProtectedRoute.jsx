import { Navigate } from "react-router-dom";
import { getRole, getToken } from "../auth/tokenStorage";

export default function ProtectedRoute({ role, children }) {
  const token = getToken();
  const currentRole = getRole();

  if (!token) return <Navigate to="/" replace />;
  if (role && currentRole !== role) return <Navigate to="/" replace />;

  return children;
}
