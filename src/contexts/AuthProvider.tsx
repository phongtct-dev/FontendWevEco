// src/providers/AuthProvider.tsx
import React, { useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import apiClient from '@/api/apiClient';
import { Box, CircularProgress } from '@mui/material';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { setAuth, setIsInitialLoading, isInitialLoading } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data } = await apiClient.get('/profile/profile');
        setAuth(data.data);
      } catch {
        setAuth(null);
      } finally {
        setIsInitialLoading(false);
      }
    };

    initAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isInitialLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return <>{children}</>;
};