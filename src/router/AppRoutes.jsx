import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import { isAuthenticated } from '../utils/token';

import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import ResetPasswordPage from '../pages/ResetPasswordPage';

// Tiny placeholder used until the dashboard feature branch is merged.
// Once feature/dashboard lands, this file is replaced.
function DashboardPlaceholder() {
  return (
    <div style={{ padding: 32 }}>
      <h2>Dashboard</h2>
      <p>The dashboard page is added by the feature/dashboard branch.</p>
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ padding: 32 }}>
      <h2>404 - Page not found</h2>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* root - go where the token says */}
      <Route
        path="/"
        element={<Navigate to={isAuthenticated() ? '/dashboard' : '/login'} replace />}
      />

      {/* public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPlaceholder />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
