import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

interface RequireRoleProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export const RequireRole: React.FC<RequireRoleProps> = ({
  children,
  allowedRoles,
}) => {
  const { session, role, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        Checking permissions...
      </div>
    );
  }

  // Not logged in at all
  if (!session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Determine access based on array of allowed roles
  // If the user's role isn't inside allowedRoles, block access
  if (role && !allowedRoles.includes(role)) {
    // Basic redirect for unauthorized access (fallback: send to user dashboard)
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
