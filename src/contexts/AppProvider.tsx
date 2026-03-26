import React, { useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

// Import logic từ hệ thống mới
import { createAppTheme } from '@/theme'; 
import { queryClient } from '@/api/queryClient';
import { useThemeStore } from '@/store/useThemeStore';

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  // Lấy mode (light/dark) từ Zustand Store
  const { mode } = useThemeStore();

  /**
   * Senior Note: 
   * Sử dụng useMemo để tránh việc tính toán và tạo lại Object Theme 
   * mỗi khi Provider bị re-render không cần thiết. 
   * Theme chỉ khởi tạo lại khi 'mode' thay đổi.
   */
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        {/* CssBaseline giúp đồng bộ màu nền body theo mode light/dark của MUI */}
        <CssBaseline /> 
        
        {children}
        
        {/* Thông báo Toast toàn hệ thống */}
        <Toaster 
          position="top-right" 
          reverseOrder={false} 
          toastOptions={{
            // Tùy chỉnh style cho phù hợp với theme nếu cần
            duration: 3000,
            style: {
              borderRadius: '8px',
              background: mode === 'dark' ? '#333' : '#fff',
              color: mode === 'dark' ? '#fff' : '#333',
            },
          }}
        />
      </ThemeProvider>
    </QueryClientProvider>
  );
};