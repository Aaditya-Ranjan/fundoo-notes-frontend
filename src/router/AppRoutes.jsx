import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import { isAuthenticated } from '../utils/token';

import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import ResetPasswordPage from '../pages/ResetPasswordPage';
import DashboardPage from '../pages/DashboardPage';
import ArchivePage from '../pages/ArchivePage';
import TrashPage from '../pages/TrashPage';
import LabelPage from '../pages/LabelPage';
import ReminderPage from '../pages/ReminderPage';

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
      <Route
        path="/"
        element={<Navigate to={isAuthenticated() ? '/dashboard' : '/login'} replace />}
      />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/archive"   element={<ProtectedRoute><ArchivePage   /></ProtectedRoute>} />
      <Route path="/trash"     element={<ProtectedRoute><TrashPage     /></ProtectedRoute>} />
      <Route path="/labels"    element={<ProtectedRoute><LabelPage     /></ProtectedRoute>} />
      <Route path="/labels/:labelId" element={<ProtectedRoute><LabelPage /></ProtectedRoute>} />
      <Route path="/reminders" element={<ProtectedRoute><ReminderPage  /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
