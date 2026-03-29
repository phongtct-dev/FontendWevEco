import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import {  Typography, Button, Container } from '@mui/material';
import { ErrorOutline } from '@mui/icons-material';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: ''
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.href = '/'; // Trở về trang chủ
  };

  public render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
          <ErrorOutline sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
          <Typography variant="h4" fontWeight={900} gutterBottom>
            Ôi hỏng! Đã có lỗi xảy ra.
          </Typography>
          <Typography color="text.secondary" mb={4}>
            Chúng tôi đang nỗ lực khắc phục. Vui lòng thử lại sau.
          </Typography>
          <Button variant="contained" onClick={this.handleReset} sx={{ borderRadius: 2 }}>
            Quay lại trang chủ
          </Button>
        </Container>
      );
    }

    return this.props.children;
  }
}