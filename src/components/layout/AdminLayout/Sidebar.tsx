export interface SidebarProps {
  drawerWidth: number;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}


import React from 'react';
import { 
  Box, Drawer, List, ListItem, ListItemButton, 
  ListItemIcon, ListItemText, Typography, Divider, alpha, useTheme, 
 
} from '@mui/material';
import { 
  Inventory, Category, People, 
  RateReview, ConfirmationNumber, LocalShipping, BarChart, 
  Badge,
  LocalOffer
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';


// 1. Tách cấu trúc Menu ra khỏi Component chính (DRY)
const MENU_ITEMS = [
{ text: 'Tổng quan', icon: <BarChart />, path: '/admin/dashboard', roles: ['admin', 'staff'] },
  { text: 'Sản phẩm', icon: <Inventory />, path: '/admin/products', roles: ['admin', 'staff'] },
  { text: 'Danh mục', icon: <Category />, path: '/admin/categories', roles: ['admin', 'staff'] },
  { text: 'Đơn hàng', icon: <LocalShipping />, path: '/admin/orders', roles: ['admin', 'staff'] },
  { text: 'Nhân viên', icon: <Badge />, path: '/admin/employees', roles: ['admin'] }, // Chỉ Admin thấy
  { text: 'Khách hàng', icon: <People />, path: '/admin/customers', roles: ['admin'] },
  { text: 'Voucher', icon: <ConfirmationNumber />, path: '/admin/vouchers', roles: ['admin', 'staff'] },
  { text: 'Đánh giá', icon: <RateReview />, path: '/admin/reviews', roles: ['admin', 'staff'] },
  { text: 'Giảm giá sản phẩm', icon: <LocalOffer />, path: '/admin/product-discounts',  roles: ['admin', 'staff'] }
];

const Sidebar: React.FC<SidebarProps> = ({ drawerWidth, isMobileOpen, onCloseMobile }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // 2. Nội dung bên trong Sidebar (Dùng chung cho cả Mobile và Desktop)
  const renderContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo Section */}
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{ 
          width: 32, 
          height: 32, 
          bgcolor: 'primary.main', 
          borderRadius: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>E</Box>
        <Typography variant="h6" fontWeight={900} color="primary" sx={{ letterSpacing: 0.5 }}>
          ECO<Box component="span" sx={{ color: 'text.primary' }}>ADMIN</Box>
        </Typography>
      </Box>

      <Divider sx={{ mb: 1, opacity: 0.6 }} />

      {/* Menu List */}
      <List sx={{ px: 2, flexGrow: 1 }}>
        {MENU_ITEMS.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  onCloseMobile(); // Tự động đóng sidebar trên mobile khi chuyển trang
                }}
                sx={{
                  borderRadius: 2,
                  py: 1.2,
                  bgcolor: active ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                  color: active ? 'primary.main' : 'text.secondary',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                    transform: 'translateX(4px)',
                  },
                }}
              >
                <ListItemIcon sx={{ 
                  color: active ? 'primary.main' : 'inherit', 
                  minWidth: 38,
                  '& svg': { fontSize: 22 }
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  primaryTypographyProps={{ 
                    fontSize: '0.875rem', 
                    fontWeight: active ? 700 : 500 
                  }} 
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box component="nav" sx={{  }}>
      {/* 3. MOBILE SIDEBAR (Temporary) */}
      <Drawer
        variant="temporary"
        open={isMobileOpen}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }} // Cải thiện hiệu năng trên mobile
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: drawerWidth,
            boxShadow: theme.shadows[8]
          },
        }}
      >
        {renderContent}
      </Drawer>

      {/* 4. DESKTOP SIDEBAR (Permanent) */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: drawerWidth, 
            borderRight: `1px solid ${theme.palette.divider}`,
            bgcolor: theme.palette.background.paper,
          },
        }}
        open
      >
        {renderContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;