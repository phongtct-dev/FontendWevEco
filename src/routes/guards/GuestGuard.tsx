import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

const GuestGuard = () => {
  const { isAuthenticated } = useAuthStore();

  // Nếu đã login, không cho vào các trang như Login/Register nữa
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default GuestGuard;