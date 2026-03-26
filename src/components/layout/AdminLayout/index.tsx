// src/layouts/AdminLayout/index.tsx
import React, { useState } from 'react';
import { Box, useTheme } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import AdminHeader from './AdminHeader';

const DRAWER_WIDTH = 280;

const AdminLayout: React.FC = () => {
  const theme = useTheme();
  // Loại bỏ isDesktop nếu không dùng để logic UI cho CSS (xs, md) đảm nhiệm
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };
  

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F9FAFB' }}>
      {/* 1. Sidebar */}
         <Sidebar 
        drawerWidth={DRAWER_WIDTH} 
        isMobileOpen={mobileOpen} 
        onCloseMobile={handleDrawerClose} 
      />

      <Box 
        sx={{ 
          flexGrow: 1, 
          display: 'flex',
          flexDirection: 'column',
          // Đảm bảo Main Content không bị Sidebar đè lên trên Desktop
          ml: { md: `${DRAWER_WIDTH}px` },
          minWidth: 0 ,// Chống vỡ layout với các phần tử lớn bên trong
          justifyContent: 'center'
        }}
      >
         
        
        {/* 2. Admin Header */}
        <AdminHeader onOpenSidebar={handleDrawerToggle} />

        {/* 3. Main Content Area */}
        <Box 
          component="main" 
          sx={{ 
            p: { xs: 2, md: 4 }, 
            flexGrow: 1,
            transition: theme.transitions.create('margin', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          }}
        >
            
          {/* Outlet render các trang con (Dashboard, Products...) */}
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;