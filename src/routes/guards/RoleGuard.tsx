import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import type { Role } from '@/types/auth';

interface RoleGuardProps {
  allowedRoles: Role[];
}

const RoleGuard = ({ allowedRoles }: RoleGuardProps) => {
  const { user, isAuthenticated } = useAuthStore();

  // 1. Check login trước (phòng hờ quên bọc AuthGuard bên ngoài)
  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />;
  }

  // 2. Check quyền
  if (user && !allowedRoles.includes(user.role)) {
    // Nếu không đủ quyền, đẩy về trang 403 Forbidden hoặc Home
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
};

export default RoleGuard;