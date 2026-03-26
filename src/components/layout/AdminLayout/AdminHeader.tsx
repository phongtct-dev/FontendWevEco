import React, { useState } from 'react';
import { 
  AppBar, Toolbar, IconButton, Typography, 
  Stack, Avatar, Menu, MenuItem, alpha, useTheme 
} from '@mui/material';
import { Menu as MenuIcon, Logout, Person} from '@mui/icons-material';
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

interface AdminHeaderProps {
  onOpenSidebar: () => void;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ onOpenSidebar }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => {
    logout();
    toast.success('Đã đăng xuất khỏi quyền Admin');
    navigate('/sign-in');
  };

  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        bgcolor: alpha(theme.palette.background.paper, 0.8),
        backdropFilter: 'blur(6px)',
        color: 'text.primary',
        borderBottom: `1px solid ${theme.palette.divider}`,
        boxShadow: 'none',
        zIndex: theme.zIndex.drawer + 1,
       
      }}
    >
      <Toolbar>
        {/* Nút mở menu trên Mobile */}
        <IconButton 
          edge="start" 
          onClick={onOpenSidebar} 
          sx={{ mr: 2, display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="subtitle1" fontWeight={700} sx={{ flexGrow: 1 }}>
          Hệ thống quản trị
        </Typography>

        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Xin chào, <strong>{user?.fullName}</strong>
          </Typography>
          
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0.5 }}>
            <Avatar 
              src={user?.avatar} 
              sx={{ width: 35, height: 35, bgcolor: 'primary.main' }}
            >
              {user?.fullName.charAt(0)}
            </Avatar>
          </IconButton>
        </Stack>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          slotProps={{ paper: { sx: { mt: 1, width: 200, borderRadius: 2 } } }}
        >
          <MenuItem onClick={() => navigate('/profile')}>
            <Person fontSize="small" sx={{ mr: 1.5 }} /> Hồ sơ
          </MenuItem>
          <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
            <Logout fontSize="small" sx={{ mr: 1.5 }} /> Đăng xuất
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default AdminHeader;