import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Grid as Grid, Typography, Box, Skeleton, Paper, Stack, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Avatar
} from '@mui/material';
import { TrendingUp, Receipt, WarningAmber, ShoppingCartCheckout } from '@mui/icons-material';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

// FIX LỖI ANY: Import Type chính xác từ thư viện Recharts
import type { ValueType, NameType, Formatter } from 'recharts/types/component/DefaultTooltipContent';

import { analyticsService } from '../services/analyticsService';

const DashboardPage: React.FC = () => {
  // 1. Fetch dữ liệu từ API
  const { data: revStats, isLoading: revLoading } = useQuery({
    queryKey: ['admin-revenue-stats'],
    queryFn: () => analyticsService.getRevenueStats({ year: 2026 }),
  });

  const { data: invStats, isLoading: invLoading } = useQuery({
    queryKey: ['admin-inventory-stats'],
    queryFn: analyticsService.getInventoryStats,
  });

  const { data: perfStats, isLoading: perfLoading } = useQuery({
    queryKey: ['admin-product-performance'],
    queryFn: () => analyticsService.getProductPerformance(5),
  });

  // 2. Format dữ liệu cho biểu đồ
  const chartData = revStats?.timeSeries.map(item => ({
    name: `Tháng ${item._id.month}`,
    revenue: item.revenue,
    orders: item.orderCount
  })) || [];

  /**
   * FIX LỖI ANY: Định nghĩa hàm Formatter với đầy đủ kiểu dữ liệu.
   * Recharts yêu cầu kiểu trả về của formatter là [ReactNode, NameType] hoặc tương đương.
   */
  const formatTooltipValue: Formatter<ValueType, NameType> = (value) => {
    if (typeof value === 'number') {
      return [value.toLocaleString('vi-VN') + ' ₫', 'Doanh thu'];
    }
    return [value?.toString() || '0', ''];
  };

  const summaryCards = [
    {
      title: 'Doanh thu thực tế',
      value: `${revStats?.overview?.actualRevenue?.toLocaleString('vi-VN') ?? 0} ₫`,
      icon: <TrendingUp color="primary" />,
      loading: revLoading,
      color: '#e3f2fd'
    },
    {
      title: 'Sản phẩm sắp hết',
      value: invStats?.overview?.lowStockCount ?? 0,
      icon: <WarningAmber color="warning" />,
      loading: invLoading,
      color: '#fff3e0'
    },
    {
      title: 'Tổng Voucher đã dùng',
      value: `${revStats?.overview?.totalVoucher?.toLocaleString('vi-VN') ?? 0} ₫`,
      icon: <Receipt color="error" />,
      loading: revLoading,
      color: '#ffebee'
    }
  ];

  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight={800} mb={4}>Hệ thống quản trị</Typography>
      
      {/* Row 1: Summary Cards */}
      <Grid container spacing={3} mb={4}>
        {summaryCards.map((item, index) => (
          <Grid size={{ xs: 12, md: 4 }} key={index}>
            <Paper elevation={0} sx={{ p: 3, borderRadius: 4, bgcolor: item.color, border: '1px solid rgba(0,0,0,0.05)' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>{item.title}</Typography>
                  {item.loading ? (
                    <Skeleton width={100} height={40} />
                  ) : (
                    <Typography variant="h5" fontWeight={900} mt={1}>{item.value}</Typography>
                  )}
                </Box>
                <Avatar sx={{ bgcolor: 'white', width: 56, height: 56, boxShadow: 1 }}>{item.icon}</Avatar>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Row 2: Biểu đồ & Top khách hàng */}
      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 3, borderRadius: 4, minHeight: 400 }}>
            <Typography variant="h6" fontWeight={700} mb={3}>Biến động doanh thu 2026</Typography>
            <Box sx={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1976d2" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#1976d2" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `${val/1000000}M`} />
                  
                  {/* Sử dụng formatter chuẩn hóa Type */}
                  <Tooltip 
                    contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                    formatter={formatTooltipValue} 
                  />
                  
                  <Area type="monotone" dataKey="revenue" stroke="#1976d2" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, borderRadius: 4, height: '100%' }}>
            <Typography variant="h6" fontWeight={700} mb={2}>Top 5 khách hàng</Typography>
            <Stack spacing={2}>
              {revLoading ? [1,2,3,4,5].map(i => <Skeleton key={i} height={50} />) : 
                revStats?.topUsers.slice(0, 5).map((user) => (
                <Box key={user._id} sx={{ p: 1.5, bgcolor: 'grey.50', borderRadius: 2 }}>
                  <Typography variant="body2" fontWeight={700}>{user.fullName}</Typography>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary">{user.orderCount} đơn hàng</Typography>
                    <Typography variant="caption" fontWeight={700} color="primary.main">{user.totalSpent.toLocaleString('vi-VN')}₫</Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Row 3: Bảng chi tiết */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TableContainer component={Paper} sx={{ borderRadius: 4, p: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center" mb={2}>
              <WarningAmber color="warning" />
              <Typography variant="h6" fontWeight={700}>Sản phẩm sắp hết hàng</Typography>
            </Stack>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Tên sản phẩm</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>SKU</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Tồn kho</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {invLoading ? <TableRow><TableCell colSpan={3} align="center">Đang tải...</TableCell></TableRow> :
                  invStats?.overview?.lowStockItems?.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 500 }}>{item.name}</TableCell>
                      <TableCell><Typography variant="caption" sx={{ fontFamily: 'monospace' }}>{item.sku}</Typography></TableCell>
                      <TableCell align="right">
                        <Chip label={item.stock} size="small" color="error" variant="outlined" sx={{ fontWeight: 700 }} />
                      </TableCell>
                    </TableRow>
                  ))
                }
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TableContainer component={Paper} sx={{ borderRadius: 4, p: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center" mb={2}>
              <ShoppingCartCheckout color="info" />
              <Typography variant="h6" fontWeight={700}>Sản phẩm bán chậm</Typography>
            </Stack>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Sản phẩm</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Đã bán</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Giá hiện tại</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {perfLoading ? <TableRow><TableCell colSpan={3} align="center">Đang tải...</TableCell></TableRow> :
                  perfStats?.slowSelling.slice(0, 5).map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 500 }}>{item.name}</TableCell>
                      <TableCell align="right">{item.sold}</TableCell>
                      <TableCell align="right">{item.price.toLocaleString('vi-VN')}₫</TableCell>
                    </TableRow>
                  ))
                }
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;