// src/modules/category/components/CategoryList.tsx
import React from 'react';
import { Stack, Typography, Avatar, ButtonBase, Skeleton } from '@mui/material';
import { useCategories } from '../hooks/useCategories';
// FIX: Import đúng tên đã export từ types/category
import type { Category, ICategoryItemProps } from '@/types/category';

const CategoryItem: React.FC<ICategoryItemProps> = ({ name, image, active, onClick }) => (
  <ButtonBase 
    onClick={onClick}
    sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minWidth: 80,
      transition: '0.3s',
      transform: active ? 'scale(1.1)' : 'scale(1)',
    }}
  >
    <Avatar 
      src={image} 
      sx={{ 
        width: 64, height: 64, mb: 1, 
        border: '2px solid',
        borderColor: active ? 'primary.main' : 'transparent',
      }} 
    />
    <Typography variant="caption" fontWeight={active ? 800 : 500}>
      {name}
    </Typography>
  </ButtonBase>
);

const CategoryList: React.FC<{ onSelect: (id: string) => void; activeId?: string }> = ({ onSelect, activeId }) => {
  // Hook lúc này trả về CategoryData (có .categories và .pagination)
  const { data, isLoading } = useCategories({limit: 10});

  if (isLoading) return <Skeleton variant="rectangular" height={100} />;

  return (
    <Stack direction="row" spacing={3} sx={{ py: 3, overflowX: 'auto' }}>
      <CategoryItem 
        name="Tất cả" 
        image="/icons/all.svg" 
        active={!activeId} 
        onClick={() => onSelect('')} 
      />
      {data?.categories.map((cat: Category) => (
        <CategoryItem 
          key={cat._id}
          name={cat.name}
          image={cat.image}
          active={activeId === cat._id}
          onClick={() => onSelect(cat._id)}
        />
      ))}
    </Stack>
  );
};

export default CategoryList;