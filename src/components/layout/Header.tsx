import React, { useState } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, IconButton, 
  Stack, Box, useTheme, Badge, InputBase, alpha, Container,
  Tooltip, Avatar, Menu, MenuItem, Divider
} from '@mui/material';
import {
  DarkMode, LightMode, ShoppingCart, Person, Search, 
  Logout, History, LocalShipping
} from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useThemeStore } from '@/store/useThemeStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useCart } from '@/modules/cart/hooks/useCart';
import { authService } from '@/modules/auth/services/authService';
import toast from 'react-hot-toast';
import { orderService } from '@/modules/order/services/orderService';
import { useQuery } from '@tanstack/react-query';
import { useProductQuery } from '@/modules/product/hooks/useProductQuery';

const Header: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  
  const { mode, toggleTheme } = useThemeStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { cart } = useCart();
  const totalItems = cart?.cartStats?.itemCount || 0;
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  
  const { params, updateParams } = useProductQuery();
  const [localSearch, setLocalSearch] = useState(params.keyword || '');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      updateParams({ keyword: localSearch, page: 1 }, true); 
    }
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorEl(null);
  };

  const { data: orderContainer } = useQuery({
    queryKey: ['orders', user?._id],
    queryFn: () => orderService.getUserOrders({ page: 1, limit: 50 }),
    enabled: isAuthenticated 
  });

  const shippingCount = orderContainer?.orders?.filter(o => o.status === 'SHIPPING').length || 0;

  const handleLogout = async () => {
    try {
      handleCloseUserMenu();
      await authService.signOut(); 
      logout();
      toast.success('Đã đăng xuất thành công');
      navigate('/');
    } catch (error) {
      // SỬA LỖI TẠI ĐÂY: Sử dụng biến error để log dữ liệu
      console.error("Logout failed details:", error);
      logout();
      navigate('/sign-in');
    }
  };

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{ 
        bgcolor: alpha(theme.palette.background.paper, 0.8),
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: 'text.primary',
        zIndex: theme.zIndex.drawer + 1
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 70 }}>
          
          <Typography
            variant="h5"
            component={RouterLink}
            to="/"
            sx={{ 
              mr: 4, display: 'flex', fontWeight: 900, letterSpacing: '-1px',
              color: 'primary.main', textDecoration: 'none', transition: '0.2s',
              '&:hover': { opacity: 0.8 }
            }}
          >
            ECO<Box component="span" sx={{ color: 'text.primary' }}>SHOP</Box>
          </Typography>

          <Box sx={{ 
            flexGrow: 1, display: { xs: 'none', sm: 'flex' }, alignItems: 'center',
            bgcolor: theme.palette.mode === 'light' ? 'grey.100' : 'grey.900',
            px: 2, py: 0.8, borderRadius: 2.5, mr: 4, border: '1px solid transparent',
            '&:focus-within': { borderColor: 'primary.main', bgcolor: theme.palette.background.paper }
          }}>
            <Search sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
            <InputBase
              placeholder="Tìm kiếm sản phẩm..."
              fullWidth
              sx={{ fontSize: '0.875rem' }}
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </Box>

          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title={mode === 'dark' ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}>
              <IconButton onClick={toggleTheme} size="small">
                {mode === 'dark' ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Theo dõi đơn hàng">
              <IconButton component={RouterLink} to="/orders" size="small">
                <Badge badgeContent={shippingCount} color="error">
                  <LocalShipping fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="Giỏ hàng">
              <IconButton component={RouterLink} to="/home/cart" size="small">
                <Badge badgeContent={totalItems} color="primary">
                  <ShoppingCart fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>

            <Divider orientation="vertical" flexItem sx={{ mx: 1, height: 20, alignSelf: 'center' }} />

            {isAuthenticated && user ? (
              <>
                <IconButton 
                  onClick={handleOpenUserMenu} 
                  sx={{ p: 0.5, border: `1px solid ${theme.palette.divider}` }}
                >
                  <Avatar 
                    src={user?.avatar} 
                    sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem' }}
                  >
                    {user?.fullName.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>

                <Menu
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleCloseUserMenu}
                  disableScrollLock
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                  slotProps={{ paper: { sx: { mt: 1.5, width: 220, borderRadius: 3 } } }}
                >
                  <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="subtitle2" fontWeight={700} noWrap>{user?.fullName}</Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>{user?.email}</Typography>
                  </Box>
                  <Divider />
                  <MenuItem component={RouterLink} to="/profile">
                    <Person sx={{ fontSize: 18, mr: 1.5 }} /> Hồ sơ
                  </MenuItem>
                  <MenuItem component={RouterLink} to="/orders">
                    <History sx={{ fontSize: 18, mr: 1.5 }} /> Đơn hàng
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                    <Logout sx={{ fontSize: 18, mr: 1.5 }} /> Đăng xuất
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button component={RouterLink} to="/sign-in" variant="contained" size="small" sx={{ borderRadius: 2 }}>
                Đăng nhập
              </Button>
            )}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;