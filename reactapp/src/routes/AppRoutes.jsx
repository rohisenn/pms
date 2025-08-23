import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import Page Components
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import ProductCatalogPage from '../pages/ProductCatalogPage';
import InventoryManagementPage from '../pages/InventoryManagementPage';
import NotFoundPage from '../pages/NotFoundPage';

// Import the Protected Route HOC
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Routes */}
      [cite_start]{/* The allowedRoles array is based on the Role Permissions Matrix in the SRS [cite: 167] */}
      
      <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER', 'EMPLOYEE']} />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/products" element={<ProductCatalogPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER', 'EMPLOYEE']} />}>
        <Route path="/inventory" element={<InventoryManagementPage />} />
      </Route>

      {/* Example of an Admin-only route */}
      {/* <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
        <Route path="/users" element={<UserManagementPage />} />
      </Route> */}

      {/* Catch-all route for 404 Not Found pages */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;