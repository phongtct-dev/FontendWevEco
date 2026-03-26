export interface RevenueOverview {
  totalOriginalPrice: number;
  totalSalePrice: number;
  totalVoucher: number;
  actualRevenue: number;
}

export interface RevenueTimeSeries {
  _id: { month: number; year: number };
  revenue: number;
  orderCount: number;
}

export interface TopUser {
  _id: string;
  fullName: string;
  email: string;
  totalSpent: number;
  orderCount: number;
}

export interface RevenueStatsResponse {
  overview: RevenueOverview;
  timeSeries: RevenueTimeSeries[];
  topUsers: TopUser[];
}

export interface InventoryOverview {
  totalProducts: number;
  totalStock: number;
  totalSold: number;
  lowStockCount: number;
  lowStockItems: Array<{ name: string; stock: number; sku: string }>;
}

export interface CategoryStat {
  _id: string;
  name: string;
  stock: number;
  sold: number;
  productCount: number;
}

export interface InventoryStatsResponse {
  overview: InventoryOverview;
  byCategory: CategoryStat[];
}

export interface ProductPerformStatsResponse {
  topSelling: Array<{ _id: string; name: string; totalSold: number; totalRevenue: number }>;
  topRevenue: Array<{ _id: string; name: string; totalSold: number; totalRevenue: number }>;
  slowSelling: Array<{ name: string; sku: string; stock: number; sold: number; price: number }>;
}