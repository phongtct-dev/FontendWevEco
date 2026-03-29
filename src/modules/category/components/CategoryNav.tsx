// src/modules/category/components/CategoryNav.tsx
import React from 'react';
import { Stack, Typography, Box, Avatar, Skeleton } from '@mui/material';
import { useCategories } from '../hooks/useCategories';
import { styled } from '@mui/material/styles';
import type { Category } from '@/types/category';

const CategoryItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor: 'pointer',
  padding: theme.spacing(1),
  transition: 'transform 0.2s',
  '&:hover': {
    transform: 'translateY(-5px)',
    '& .MuiTypography-root': { color: theme.palette.primary.main }
  }
}));

export const CategoryNav: React.FC = () => {
  const { data, isLoading, error } = useCategories({});

  if (isLoading) return <Box sx={{ display: 'flex', gap: 2 }}><Skeleton variant="circular" width={60} height={60} /></Box>;
  if (error) return null;

  return (
    <Stack 
      direction="row" 
      spacing={4} 
      sx={{ overflowX: 'auto', py: 2, '&::-webkit-scrollbar': { display: 'none' } }}
    >
      {data?.categories?.map((category: Category) => (
        <CategoryItem key={category._id}>
          <Avatar
            src={category.image}
            alt={category.name}
            sx={{ width: 60, height: 60, mb: 1, bgcolor: '#f5f5f5' }}
          />
          <Typography variant="caption" fontWeight={600} textAlign="center" sx={{ whiteSpace: 'nowrap' }}>
            {category.name}
          </Typography>
        </CategoryItem>
      ))}
    </Stack>
  );
};