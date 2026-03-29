import { createBrowserRouter } from 'react-router-dom';
import { adminRoutes } from './adminRoutes';
import GuestGuard from './guards/GuestGuard';
import AuthGuard from './guards/AuthGuard';
import MainLayout from '@/components/layout/MainLayout';
import SignInPage from '@/modules/auth/pages/SignInPage';
import SignUpPage from '@/modules/auth/pages/SignUpPage';
import VerifyOtpPage from '@/modules/auth/pages/VerifyOtpPage';
import HomePage from '@/app/pages/Home/page';
import ProductDetailPage from '@/modules/product/pages/ProductDetailPage';
import CartPage from '@/modules/cart/pages/CartPage';
import ProfilePage from '@/modules/profile/pages/ProfilePage';
import CheckoutPage from '@/modules/order/pages/CheckoutPage';
import UpdateProfilePage from '@/modules/profile/pages/UpdateProfilePage';
import OrderHistoryPage from '@/modules/order/pages/OrderHistoryPage';
import OrderTrackingPage from '@/modules/order/pages/OrderTrackingPage';
import OrderSuccessPage from '@/modules/order/pages/OrderSuccessPage';
import RootRedirect from './components/RootRedirect';
import SearchPage from '@/modules/product/pages/SearchPage';


export const router = createBrowserRouter([
  // 1. PUBLIC ROUTES (Ai cũng vào được)
  {
    path: '/',
    element: <RootRedirect />, // Xử lý điều hướng thông minh khi vào "/"
  },
  {
    path: '/home',
     element: <MainLayout />, 
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products/:id', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'search', element: <SearchPage /> },
    ],
  },

  // 2. GUEST ROUTES (Chỉ dành cho người chưa login)
  {
    element: <GuestGuard />,
    children: [
      { path: 'sign-in', element: <SignInPage /> },
      { path: 'sign-up', element: <SignUpPage /> },
      { path: 'verify-otp', element: <VerifyOtpPage /> },
    ],
  },

  // 3. PROTECTED ROUTES (Cần login mới vào được)
  {
    element: <AuthGuard />,
    children: [
      { path: 'profile', element: <ProfilePage /> },
      { path: '/profile/edit', element: <UpdateProfilePage/> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: '/orders', element: <OrderHistoryPage /> },
      { path: '/orders/:id', element: <OrderTrackingPage /> },
      { path: 'order/success/:id', element: <OrderSuccessPage /> },
      adminRoutes,
    ],
    
  },

  
  
  // 5. ERROR ROUTES
  { path: '403', element: <div>403 - Forbidden</div> },
  { path: '*', element: <div>404 - Not Found</div> },
]);