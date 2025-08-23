
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from '../pages/DashboardPage';
import ProductCatalogPage from '../pages/ProductCatalogPage';
import InventoryManagementPage from '../pages/InventoryManagementPage';
import NotFoundPage from '../pages/NotFoundPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

const AppRoutes = () => (
  <Routes>
  <Route path="/login" element={<LoginPage />} />
  <Route path="/register" element={<RegisterPage />} />
    <Route path="/" element={
      <ProtectedRoute roles={["ADMIN", "MANAGER", "EMPLOYEE"]}>
        <DashboardPage />
      </ProtectedRoute>
    } />
    <Route path="/dashboard" element={
      <ProtectedRoute roles={["ADMIN", "MANAGER"]}>
        <DashboardPage />
      </ProtectedRoute>
    } />
    <Route path="/products" element={
      <ProtectedRoute roles={["ADMIN", "MANAGER"]}>
        <ProductCatalogPage />
      </ProtectedRoute>
    } />
    <Route path="/inventory" element={
      <ProtectedRoute roles={["ADMIN", "MANAGER", "EMPLOYEE"]}>
        <InventoryManagementPage />
      </ProtectedRoute>
    } />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default AppRoutes;
