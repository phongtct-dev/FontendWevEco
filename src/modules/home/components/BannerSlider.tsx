import { Box, Typography, Button } from '@mui/material'; // Đã xóa Container không dùng
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';


import 'swiper/swiper-bundle.css'; 

import { banners } from '@/data/banners'; 
import type { Banner } from '@/data/banners'; 

interface Props {
  data?: Banner[];
}

const BannerSlider = ({ data }: Props) => {
  const bannerList = data || banners;

  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        style={{ height: '400px', borderRadius: '8px' }}
      >
        {bannerList.filter(b => b.isActive).map((banner) => (
          <SwiperSlide key={banner.id}>
            <Box
              sx={{
                width: '100%',
                height: '100%',
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.5), transparent), url(${banner.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                color: 'white',
                px: { xs: 4, md: 10 }
              }}
            >
              <Box>
                <Typography variant="h3" fontWeight={800} sx={{ mb: 1 }}>
                  {banner.title}
                </Typography>
                <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
                  {banner.subtitle}
                </Typography>
                <Button 
                  variant="contained" 
                  size="large" 
                  href={banner.link} 
                  sx={{ borderRadius: '20px', px: 4 }}
                >
                  Mua ngay
                </Button>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default BannerSlider;