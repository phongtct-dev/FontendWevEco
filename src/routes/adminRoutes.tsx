// src/routes/adminRoutes.tsx
import type { RouteObject } from "react-router-dom";
import RoleGuard from "./guards/RoleGuard";
import DashboardPage from "@/modules/admin/pages/DashboardPage";
import ProductListPage from "@/modules/product-admin/pages/ProductListPage";
import AdminLayout from "@/components/layout/AdminLayout";
import CategoryManagementPage from "@/modules/admin/pages/CategoryManagementPage";
import OrderManagementPage from "@/modules/order/pages/OrderManagementPage";
import EmployeeManagementPage from "@/modules/admin/pages/EmployeeManagementPage";
import CustomerManagementPage from "@/modules/admin/pages/CustomerManagementPage";
import VoucherManagementPage from "@/modules/admin/pages/VoucherManagementPage";
import ReviewManagementPage from "@/modules/admin/pages/ReviewManagementPage";
import PromotionManagementPage from "@/modules/admin/pages/PromotionManagementPage";
import AddPromotionPage from "@/modules/admin/components/AddPromotionPage";

export const adminRoutes: RouteObject = {
  path: "admin", // Bỏ dấu / ở đầu vì nó là con của route đã có AuthGuard
  element: <RoleGuard allowedRoles={["admin", "staff"]} />,
  children: [
    {
      element: <AdminLayout />,
      children: [
        { index: true, element: <DashboardPage /> }, // Sẽ là /admin
        { path: "dashboard", element: <DashboardPage /> },
        { path: "products", element: <ProductListPage /> }, // Sẽ là /admin/products
        { path: "categories", element: <CategoryManagementPage /> },
        {path: "orders",element: <OrderManagementPage />},
        {path: "employees",element: <EmployeeManagementPage />},
        {path: "customers",element: <CustomerManagementPage/>},
         {path: "vouchers",element: <VoucherManagementPage/>},
           {path: "reviews",element: <ReviewManagementPage/>},
            {path: "product-discounts",element: <PromotionManagementPage/>},
             {path: "promotions/add",element: <AddPromotionPage/>},



       


        

        // ...
      ],
    },
  ],
};
