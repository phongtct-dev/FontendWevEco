import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { 
  Dialog, DialogTitle, DialogContent, TextField, 
  Button, MenuItem, Grid as Grid, FormControlLabel, Switch 
} from '@mui/material';

import { ImageUploadField } from '@/components/ui/ImageUploadField';
import { useCategories } from '@/modules/category/hooks/useCategories';
import type { Product, ProductFormValues } from '@/types/product';
import type { Category } from '@/types/category'; // Import thêm type Category

interface Props {
  open: boolean;
  onClose: () => void;
  initialData: Product | null;
  onSubmit: (formData: FormData) => Promise<void>;
}

const ProductSchema = Yup.object().shape({
  name: Yup.string().required('Bắt buộc'),
  sku: Yup.string().required('Bắt buộc'),
  category: Yup.string().required('Bắt buộc'),
  price: Yup.number().min(0, 'Giá không được âm').required('Bắt buộc'),
  stock: Yup.number().min(0, 'Kho không được âm').required('Bắt buộc'),
  brand: Yup.string().required('Bắt buộc'),
  unit: Yup.string().required('Bắt buộc'),
  description: Yup.string().max(2000, 'Mô tả tối đa 2000 ký tự'),
});

export const ProductFormModal: React.FC<Props> = ({ open, onClose, initialData, onSubmit }) => {
  // Lấy dữ liệu category. Lưu ý: data ở đây là CategoryData
  const { data: categoryData } = useCategories({});

  const handleSubmit = async (values: ProductFormValues) => {
    const formData = new FormData();
    
    Object.entries(values).forEach(([key, value]) => {
      if (key !== 'images') {
        formData.append(key, String(value));
      }
    });

    if (Array.isArray(values.images)) {
      values.images.forEach((file) => {
        formData.append('images', file);
      });
    }
    
    await onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{initialData ? `Sửa: ${initialData.name}` : 'Thêm sản phẩm mới'}</DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Formik<ProductFormValues>
          initialValues={{
            name: initialData?.name || '',
            sku: initialData?.sku || '',
            category: initialData?.category?._id || '',
            brand: initialData?.brand || '',
            price: initialData?.price || 0,
            stock: initialData?.stock || 0,
            unit: initialData?.unit || 'phan',
            description: initialData?.description || '',
            isPublished: initialData?.isPublished ?? true,
            images: [],
          }}
          validationSchema={ProductSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, errors, touched, handleChange, setFieldValue, isSubmitting }) => (
            <Form>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 8 }}>
                  <TextField fullWidth name="name" label="Tên sản phẩm" value={values.name} onChange={handleChange} error={touched.name && !!errors.name} helperText={touched.name && errors.name} />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField fullWidth name="sku" label="Mã SKU" value={values.sku} onChange={handleChange} error={touched.sku && !!errors.sku} helperText={touched.sku && errors.sku} />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField 
                    select 
                    fullWidth 
                    name="category" 
                    label="Danh mục" 
                    value={values.category} 
                    onChange={handleChange} 
                    error={touched.category && !!errors.category}
                    helperText={touched.category && errors.category}
                  >
                    {/* SỬA LỖI TẠI ĐÂY: map trên categoryData.categories */}
                    {categoryData?.categories?.map((cat: Category) => (
                      <MenuItem key={cat._id} value={cat._id}>
                        {cat.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField fullWidth name="brand" label="Thương hiệu" value={values.brand} onChange={handleChange} error={touched.brand && !!errors.brand} helperText={touched.brand && errors.brand} />
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField fullWidth type="number" name="price" label="Giá bán" value={values.price} onChange={handleChange} />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField fullWidth type="number" name="stock" label="Số lượng kho" value={values.stock} onChange={handleChange} />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField fullWidth name="unit" label="Đơn vị tính" value={values.unit} onChange={handleChange} />
                </Grid>

                <Grid size={12}>
                  <TextField fullWidth multiline rows={4} name="description" label="Mô tả sản phẩm" value={values.description} onChange={handleChange} />
                </Grid>

                <Grid size={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={values.isPublished}
                        onChange={(e) => setFieldValue('isPublished', e.target.checked)}
                        color="primary"
                      />
                    }
                    label="Hiển thị sản phẩm công khai"
                  />
                </Grid>

                <Grid size={12}>
                  <ImageUploadField 
                    files={values.images} 
                    onFilesChange={(files) => setFieldValue('images', files)} 
                    maxFiles={5} 
                  />
                </Grid>

                <Grid size={12} sx={{ mt: 2 }}>
                  <Button fullWidth type="submit" variant="contained" size="large" disabled={isSubmitting}>
                    {initialData ? 'Lưu thay đổi' : 'Tạo sản phẩm'}
                  </Button>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};