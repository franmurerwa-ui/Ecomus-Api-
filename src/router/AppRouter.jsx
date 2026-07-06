import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ProtectedRoute from './ProtectedRoute';
import useAuthStore from '../store/authStore';

import HomePage          from '../pages/HomePage';
import ProductsPage      from '../pages/ProductsPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import CartPage          from '../pages/CartPage';
import CheckoutPage      from '../pages/CheckoutPage';
import OrderSuccessPage  from '../pages/OrderSuccessPage';
import OrdersPage        from '../pages/OrdersPage';
import OrderDetailPage   from '../pages/OrderDetailPage';
import LoginPage         from '../pages/LoginPage';
import RegisterPage      from '../pages/RegisterPage';
import WishlistPage      from '../pages/WishlistPage';
import NotFoundPage      from '../pages/NotFoundPage';

const AppRouter = () => {
  const token = useAuthStore((s) => s.token);

  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public Routes */}
        <Route path="/"           element={<HomePage />} />
        <Route path="/products"   element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/wishlist"   element={<WishlistPage />} />

        {/* Auth Routes – redirect if already logged in */}
        <Route path="/login"    element={token ? <Navigate to="/" replace /> : <LoginPage />} />
        <Route path="/register" element={token ? <Navigate to="/" replace /> : <RegisterPage />} />

        {/* Protected Routes */}
        <Route path="/cart" element={
          <ProtectedRoute><CartPage /></ProtectedRoute>
        } />
        <Route path="/checkout" element={
          <ProtectedRoute><CheckoutPage /></ProtectedRoute>
        } />
        <Route path="/order-success/:id" element={
          <ProtectedRoute><OrderSuccessPage /></ProtectedRoute>
        } />
        <Route path="/orders" element={
          <ProtectedRoute><OrdersPage /></ProtectedRoute>
        } />
        <Route path="/orders/:id" element={
          <ProtectedRoute><OrderDetailPage /></ProtectedRoute>
        } />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
