// src/modules/category/components/CategoryFormModal.tsx
import React from 'react';
import { Formik, Form, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { Dialog, DialogTitle, DialogContent, TextField, Button, Stack } from '@mui/material';
import { ImageUploadField } from '@/components/ui/ImageUploadField';
import type { Category, CategoryFormValues } from '@/types/category';

interface CategoryFormModalProps {
  open: boolean;
  onClose: () => void;
  initialValues: Category | null; // Nếu null thì là Thêm mới, có giá trị là Sửa
  onSubmit: (values: CategoryFormValues, helpers: FormikHelpers<CategoryFormValues>) => void | Promise<void>;
}

const CategorySchema = Yup.object().shape({
  name: Yup.string().required('Tên danh mục là bắt buộc'),
  description: Yup.string(),
  image: Yup.array().min(1, 'Vui lòng cung cấp hình ảnh cho danh mục'),
});

export const CategoryFormModal: React.FC<CategoryFormModalProps> = ({ 
  open, 
  onClose, 
  initialValues, 
  onSubmit 
}) => {
  // Map từ dữ liệu API sang dữ liệu F
  const defaultValues: CategoryFormValues = {
    name: initialValues?.name || '',
    description: initialValues?.description || '',
    image: [], // ImageUploadField thường cần File object, ảnh cũ sẽ xử lý riêng nếu cần preview
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {initialValues ? `Sửa danh mục: ${initialValues.name}` : 'Thêm danh mục mới'}
      </DialogTitle>
      <DialogContent>
        <Formik
          initialValues={defaultValues}
          validationSchema={CategorySchema}
          onSubmit={onSubmit}
          enableReinitialize // Quan trọng: Để cập nhật form khi initialValues thay đổi
        >
          {({ values, handleChange, setFieldValue, isSubmitting, errors, touched }) => (
            <Form>
              <Stack spacing={3} sx={{ mt: 1 }}>
                <TextField 
                  fullWidth 
                  name="name" 
                  label="Tên danh mục" 
                  value={values.name} 
                  onChange={handleChange} 
                  error={touched.name && Boolean(errors.name)}
                  helperText={touched.name && errors.name}
                />
                <TextField 
                  fullWidth 
                  multiline 
                  rows={3} 
                  name="description" 
                  label="Mô tả" 
                  value={values.description} 
                  onChange={handleChange} 
                />
                
                <ImageUploadField 
                  files={values.image} 
                  onFilesChange={(files) => setFieldValue('image', files)} 
                  maxFiles={1} 
                />
                {/* Hiển thị lỗi image nếu có */}
                {errors.image && <small style={{ color: '#d32f2f' }}>{errors.image as string}</small>}

                <Button 
                  type="submit" 
                  variant="contained" 
                  fullWidth
                  disabled={isSubmitting}
                  size="large"
                >
                  {initialValues ? 'Cập nhật danh mục' : 'Tạo mới danh mục'}
                </Button>
              </Stack>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};