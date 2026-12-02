import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { USER_ROLES } from '../../utils/constants';

export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { currentUser, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
          <p className="text-sm font-medium text-slate-500">Loading RAIS Security Gate...</p>
        </div>
      </div>
    );
  }

  // If no user logged in
  if (!currentUser || role === USER_ROLES.GUEST) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If role is not authorized for this specific route
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    // Redirect to user's appropriate home portal
    if (role === USER_ROLES.REFUGEE) return <Navigate to="/refugee/dashboard" replace />;
    if (role === USER_ROLES.NGO) return <Navigate to="/ngo/dashboard" replace />;
    if (role === USER_ROLES.ADMIN) return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};
