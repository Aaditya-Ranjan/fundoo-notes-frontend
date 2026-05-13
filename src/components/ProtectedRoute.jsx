import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated } from '../utils/token';

// A thin wrapper that gatekeeps a route. If the user has no token, send
// them to /login and remember where they were trying to go so the login
// page can bounce them back after a successful sign-in.
function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
