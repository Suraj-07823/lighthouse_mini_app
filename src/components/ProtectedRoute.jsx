import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute: Checks sessionStorage for admin authentication.
 * If not authenticated, redirects to /admin login page.
 */
export default function ProtectedRoute({ children }) {
    const isAuthenticated = sessionStorage.getItem('adminAuthenticated') === 'true';

    if (!isAuthenticated) {
        return <Navigate to="/admin" replace />;
    }

    return children;
}
