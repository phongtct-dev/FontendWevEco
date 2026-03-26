import React from 'react';
import { Container, Paper, Typography, Avatar, TextField, Button, Box, Divider } from '@mui/material';
import Grid from '@mui/material/Grid'; 
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { Edit as EditIcon } from '@mui/icons-material';

const ProfilePage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper elevation={0} variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Avatar 
              src={user.avatar} 
              sx={{ width: 100, height: 100, border: '3px solid', borderColor: 'primary.main' }} 
            />
            <Box>
              <Typography variant="h4" fontWeight={800}>{user.fullName}</Typography>
              <Typography color="text.secondary">{user.email}</Typography>
              <Typography 
                variant="caption" 
                sx={{ bgcolor: 'primary.light', color: 'primary.contrastText', px: 1, borderRadius: 1, fontWeight: 700 }}
              >
                Hạng: {user.rank || 'Thành viên'}
              </Typography>
            </Box>
          </Box>
          
          <Button 
            variant="outlined" 
            startIcon={<EditIcon />}
            onClick={() => navigate('/profile/edit')}
            sx={{ borderRadius: 2 }}
          >
            Chỉnh sửa
          </Button>
        </Box>
        
        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField 
              fullWidth 
              label="Họ và tên" 
              value={user.fullName} 
              slotProps={{ input: { readOnly: true } }} 
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField 
              fullWidth 
              label="Số điện thoại" 
              value={user.phone || 'Chưa cập nhật'} 
              slotProps={{ input: { readOnly: true } }} 
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField 
              fullWidth 
              label="Địa chỉ" 
              value={user.address || 'Chưa cập nhật'} 
              multiline 
              rows={2} 
              slotProps={{ input: { readOnly: true } }} 
            />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProfilePage;