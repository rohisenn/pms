import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; // A popular library to decode JWTs

const getUserRole = () => {
    const token = localStorage.getItem('token');
    if (!token) {
        return null;
    }
    try {
        // Assuming the role is stored in the JWT payload
        const decodedToken = jwtDecode(token);
        return decodedToken.role; // Adjust 'role' key if it's different in your JWT
    } catch (error) {
        console.error("Invalid token:", error);
        return null;
    }
};

/**
 * A component to protect routes based on user roles.
 * @param {{ allowedRoles: string[] }} props The roles allowed to access this route.
 */
const ProtectedRoute = ({ allowedRoles }) => {
    const userRole = getUserRole();

    if (!userRole) {
        // If no user is logged in, redirect to the login page
        return <Navigate to="/login" replace />;
    }

    // Check if the user's role is in the list of allowed roles
    const isAuthorized = allowedRoles.includes(userRole);

    return isAuthorized ? <Outlet /> : <Navigate to="/unauthorized" replace />;
};

export default ProtectedRoute;