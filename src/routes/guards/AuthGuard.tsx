// src/routes/guards/AuthGuard.tsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

const AuthGuard = () => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  // Nếu chưa đăng nhập, đá về sign-in và lưu lại trang định vào (state.from)
  if (!isAuthenticated) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default AuthGuard;