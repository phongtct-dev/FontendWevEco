import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Box, Stack, Typography, IconButton, alpha } from '@mui/material';
import { AddPhotoAlternate, Close } from '@mui/icons-material';

interface ImageUploadFieldProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({ files, onFilesChange, maxFiles = 5 }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onFilesChange([...files, ...acceptedFiles].slice(0, maxFiles));
  }, [files, onFilesChange, maxFiles]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles
  });

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    onFilesChange(newFiles);
  };

  return (
    <Box>
      <Box
        {...getRootProps()}
        sx={{
          border: '2px dashed',
          borderColor: isDragActive ? 'primary.main' : 'divider',
          borderRadius: 3,
          p: 4,
          textAlign: 'center',
          cursor: 'pointer',
          bgcolor: isDragActive ? alpha('#1976d2', 0.05) : 'transparent',
          transition: '0.3s',
          '&:hover': { borderColor: 'primary.main' }
        }}
      >
        <input {...getInputProps()} />
        <AddPhotoAlternate sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
        <Typography variant="body2" color="text.secondary">
          Kéo thả ảnh vào đây hoặc click để chọn ({files.length}/{maxFiles})
        </Typography>
      </Box>

      {files.length > 0 && (
        <Stack direction="row" spacing={2} mt={2} flexWrap="wrap">
          {files.map((file, index) => (
            <Box key={index} sx={{ position: 'relative', width: 80, height: 80 }}>
              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }}
              />
              <IconButton
                size="small"
                onClick={() => removeFile(index)}
                sx={{ position: 'absolute', top: -8, right: -8, bgcolor: 'error.main', color: 'white', '&:hover': { bgcolor: 'error.dark' } }}
              >
                <Close sx={{ fontSize: 12 }} />
              </IconButton>
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  );
};