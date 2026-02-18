/* ============================================
   Dashboard Type Definitions
   ============================================ */

export interface KPIData {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  trend: "up" | "down" | "neutral";
  sparklineData: number[];
  color: string;
}

export interface RevenueTrendPoint {
  month: string;
  revenue: number;
  previousYear: number;
  orders: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

export interface ProductData {
  name: string;
  revenue: number;
  units: number;
  growth: number;
  color: string;
}

export interface FunnelStage {
  stage: string;
  value: number;
  percentage: number;
  color: string;
}

export interface CustomerSegmentData {
  month: string;
  newCustomers: number;
  returningCustomers: number;
}

export interface RegionData {
  region: string;
  revenue: number;
  orders: number;
  percentage: number;
  growth: number;
}

export type OrderStatus =
  | "completed"
  | "processing"
  | "shipped"
  | "cancelled"
  | "refunded";

export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  status: OrderStatus;
  date: string;
  paymentMethod: string;
}

export interface NavItem {
  icon: string;
  label: string;
  path: string;
  badge?: number;
}
