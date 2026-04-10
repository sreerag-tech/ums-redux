import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }: any) {
  const isAdmin = localStorage.getItem("isAdmin");

  if (!isAdmin || isAdmin !== "true") {
    return <Navigate to="/admin-login" />;
  }

  return children;
}