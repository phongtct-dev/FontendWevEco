import React from 'react';
import { Box, Container, Typography, Stack, IconButton, Divider, Link } from '@mui/material';
import Grid from '@mui/material/Grid';
import { Facebook, Instagram, Twitter, YouTube, Phone, Email, LocationOn } from '@mui/icons-material';

const Footer: React.FC = () => {
  return (
    <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', pt: 8, pb: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 900, mb: 2, color: 'primary.light' }}>
              ECOSHOP
            </Typography>
            <Typography variant="body2" sx={{ color: 'grey.400', mb: 3, maxWidth: 300 }}>
              Nơi cung cấp thực phẩm sạch và hải sản tươi sống chất lượng cao nhất cho gia đình bạn.
            </Typography>
            <Stack direction="row" spacing={1}>
              {[Facebook, Instagram, Twitter, YouTube].map((Icon, index) => (
                <IconButton key={index} sx={{ color: 'grey.400', '&:hover': { color: 'primary.light', bgcolor: 'rgba(255,255,255,0.05)' } }}>
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Cửa hàng</Typography>
            <Stack spacing={1.5}>
              {['Tất cả sản phẩm', 'Khuyến mãi', 'Hải sản', 'Trái cây'].map((text) => (
                <Link key={text} href="#" color="grey.400" underline="none" variant="body2" sx={{ '&:hover': { color: 'primary.light' } }}>
                  {text}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Support */}
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Hỗ trợ</Typography>
            <Stack spacing={1.5}>
              {['Chính sách bảo mật', 'Điều khoản sử dụng', 'Liên hệ', 'Câu hỏi thường gặp'].map((text) => (
                <Link key={text} href="#" color="grey.400" underline="none" variant="body2" sx={{ '&:hover': { color: 'primary.light' } }}>
                  {text}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Thông tin liên hệ</Typography>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Phone fontSize="small" sx={{ color: 'primary.light' }} />
                <Typography variant="body2" color="grey.400">0123 456 789</Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Email fontSize="small" sx={{ color: 'primary.light' }} />
                <Typography variant="body2" color="grey.400">support@ecoshop.com</Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <LocationOn fontSize="small" sx={{ color: 'primary.light' }} />
                <Typography variant="body2" color="grey.400">99 Đường ABC, Quận 1, TP.HCM</Typography>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 6, borderColor: 'rgba(255,255,255,0.05)' }} />
        
        <Typography variant="caption" color="grey.600" display="block" textAlign="center">
          © 2026 EcoShop Ecommerce. All rights reserved. Designed by Senior FE.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;