import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Preusmeri neprijavljene korisnike na login
export default function ProtectedRoute({ children }) {
  const token = useSelector((s) => s.auth.token);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}
