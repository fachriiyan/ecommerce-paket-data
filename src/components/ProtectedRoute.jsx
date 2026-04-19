import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const ProtectedRoute = ({ children }) => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    // Jika tidak ada user, arahkan ke login
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;