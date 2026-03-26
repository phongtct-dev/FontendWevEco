// src/routes/components/RootRedirect.tsx
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

const RootRedirect = () => {
  const { user, isAuthenticated } = useAuthStore();

  // RootRedirect chạy bên trong RouterProvider, 
  // nên nó sẽ được thừa hưởng state từ AuthProvider bọc bên ngoài App.tsx

  if (isAuthenticated) {
    // Nếu là Admin/Staff -> Vào khu vực Admin
    if (user?.role === 'admin' || user?.role === 'staff') {
      return <Navigate to="/admin" replace />;
    }
    // Nếu là User thường -> Vào trang Home
    return <Navigate to="/home" replace />;
  }

  // Nếu chưa login -> Vào trang Home (Guest)
  return <Navigate to="/home" replace />;
};

export default RootRedirect;