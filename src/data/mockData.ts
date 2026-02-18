import type {
  KPIData,
  RevenueTrendPoint,
  CategoryData,
  ProductData,
  FunnelStage,
  CustomerSegmentData,
  RegionData,
  Order,
} from "../types/dashboard";

/* ============================================
   KPI Summary Data
   ============================================ */
export const kpiData: KPIData[] = [
  {
    title: "Total Revenue",
    value: "₹2,847,263",
    change: 12.5,
    changeLabel: "vs last month",
    icon: "indian-rupee",
    trend: "up",
    sparklineData: [30, 45, 35, 50, 49, 60, 70, 65, 80, 75, 90, 85],
    color: "#7c5ce7",
  },
  {
    title: "Total Orders",
    value: "18,429",
    change: 8.2,
    changeLabel: "vs last month",
    icon: "shopping-cart",
    trend: "up",
    sparklineData: [20, 35, 25, 45, 38, 55, 48, 62, 58, 70, 65, 75],
    color: "var(--color-accent-violet)",
  },
  {
    title: "Avg Order Value",
    value: "₹154.50",
    change: 3.8,
    changeLabel: "vs last month",
    icon: "trending-up",
    trend: "up",
    sparklineData: [40, 42, 38, 45, 43, 47, 50, 48, 52, 55, 53, 58],
    color: "var(--color-accent-emerald)",
  },
  {
    title: "Return Rate",
    value: "3.2%",
    change: -0.5,
    changeLabel: "vs last month",
    icon: "rotate-ccw",
    trend: "down",
    sparklineData: [5, 4.5, 5.2, 4.8, 4.2, 3.8, 4.0, 3.5, 3.8, 3.4, 3.2, 3.2],
    color: "var(--color-accent-rose)",
  },
];

/* ============================================
   Revenue Trend (12 months)
   ============================================ */
export const revenueTrendData: RevenueTrendPoint[] = [
  { month: "Jan", revenue: 186000, previousYear: 165000, orders: 1205 },
  { month: "Feb", revenue: 205000, previousYear: 178000, orders: 1340 },
  { month: "Mar", revenue: 237000, previousYear: 195000, orders: 1520 },
  { month: "Apr", revenue: 215000, previousYear: 188000, orders: 1398 },
  { month: "May", revenue: 248000, previousYear: 210000, orders: 1610 },
  { month: "Jun", revenue: 262000, previousYear: 225000, orders: 1705 },
  { month: "Jul", revenue: 234000, previousYear: 218000, orders: 1520 },
  { month: "Aug", revenue: 278000, previousYear: 238000, orders: 1812 },
  { month: "Sep", revenue: 258000, previousYear: 228000, orders: 1680 },
  { month: "Oct", revenue: 295000, previousYear: 252000, orders: 1925 },
  { month: "Nov", revenue: 312000, previousYear: 275000, orders: 2040 },
  { month: "Dec", revenue: 317000, previousYear: 290000, orders: 2074 },
];

/* ============================================
   Revenue by Category
   ============================================ */
export const categoryData: CategoryData[] = [
  { name: "Electronics", value: 854178, color: "#7c5ce7", percentage: 30 },
  { name: "Clothing", value: 569453, color: "#8b5cf6", percentage: 20 },
  { name: "Home & Garden", value: 427090, color: "#10b981", percentage: 15 },
  { name: "Sports", value: 370544, color: "#f59e0b", percentage: 13 },
  { name: "Books", value: 284726, color: "#ec4899", percentage: 10 },
  { name: "Beauty", value: 199308, color: "#06b6d4", percentage: 7 },
  { name: "Toys", value: 85418, color: "#f43f5e", percentage: 3 },
  { name: "Other", value: 56546, color: "#64748b", percentage: 2 },
];

/* ============================================
   Top Products
   ============================================ */
export const topProductsData: ProductData[] = [
  {
    name: 'MacBook Pro 16"',
    revenue: 285400,
    units: 142,
    growth: 18.5,
    color: "#7c5ce7",
  },
  {
    name: "iPhone 15 Pro",
    revenue: 248200,
    units: 312,
    growth: 24.2,
    color: "#8b5cf6",
  },
  {
    name: "AirPods Pro 2",
    revenue: 182600,
    units: 914,
    growth: 12.8,
    color: "#10b981",
  },
  {
    name: "Sony WH-1000XM5",
    revenue: 156800,
    units: 448,
    growth: 9.4,
    color: "#f59e0b",
  },
  {
    name: "iPad Air M2",
    revenue: 134500,
    units: 269,
    growth: 15.7,
    color: "#ec4899",
  },
  {
    name: "Samsung S24 Ultra",
    revenue: 121300,
    units: 182,
    growth: 22.1,
    color: "#06b6d4",
  },
  {
    name: "Nike Air Max 90",
    revenue: 98700,
    units: 658,
    growth: 7.3,
    color: "#f43f5e",
  },
  {
    name: "Dyson V15",
    revenue: 87400,
    units: 194,
    growth: 11.6,
    color: "#a78bfa",
  },
];

/* ============================================
   Purchase Funnel
   ============================================ */
export const funnelData: FunnelStage[] = [
  { stage: "Website Visits", value: 245000, percentage: 100, color: "#7c5ce7" },
  { stage: "Product Views", value: 148000, percentage: 60.4, color: "#8b5cf6" },
  { stage: "Add to Cart", value: 52000, percentage: 21.2, color: "#f59e0b" },
  { stage: "Checkout", value: 28400, percentage: 11.6, color: "#ec4899" },
  { stage: "Purchase", value: 18429, percentage: 7.5, color: "#10b981" },
];

/* ============================================
   Customer Segments
   ============================================ */
export const customerSegmentData: CustomerSegmentData[] = [
  { month: "Jan", newCustomers: 820, returningCustomers: 385 },
  { month: "Feb", newCustomers: 910, returningCustomers: 430 },
  { month: "Mar", newCustomers: 1050, returningCustomers: 470 },
  { month: "Apr", newCustomers: 920, returningCustomers: 478 },
  { month: "May", newCustomers: 1080, returningCustomers: 530 },
  { month: "Jun", newCustomers: 1150, returningCustomers: 555 },
  { month: "Jul", newCustomers: 980, returningCustomers: 540 },
  { month: "Aug", newCustomers: 1220, returningCustomers: 592 },
  { month: "Sep", newCustomers: 1100, returningCustomers: 580 },
  { month: "Oct", newCustomers: 1320, returningCustomers: 605 },
  { month: "Nov", newCustomers: 1400, returningCustomers: 640 },
  { month: "Dec", newCustomers: 1430, returningCustomers: 644 },
];

/* ============================================
   Geographic Revenue
   ============================================ */
export const regionData: RegionData[] = [
  {
    region: "North America",
    revenue: 1138905,
    orders: 7371,
    percentage: 40,
    growth: 14.2,
  },
  {
    region: "Europe",
    revenue: 797233,
    orders: 5160,
    percentage: 28,
    growth: 11.8,
  },
  {
    region: "Asia Pacific",
    revenue: 427090,
    orders: 2948,
    percentage: 15,
    growth: 22.5,
  },
  {
    region: "Latin America",
    revenue: 199308,
    orders: 1290,
    percentage: 7,
    growth: 18.3,
  },
  {
    region: "Middle East",
    revenue: 142363,
    orders: 921,
    percentage: 5,
    growth: 8.7,
  },
  {
    region: "Africa",
    revenue: 85418,
    orders: 552,
    percentage: 3,
    growth: 32.1,
  },
  { region: "Other", revenue: 56946, orders: 187, percentage: 2, growth: 5.4 },
];

/* ============================================
   Recent Orders
   ============================================ */
export const recentOrders: Order[] = [
  {
    id: "ORD-7892",
    customer: "Sarah Johnson",
    email: "sarah.j@email.com",
    product: 'MacBook Pro 16"',
    amount: 2499.0,
    status: "completed",
    date: "2026-02-15",
    paymentMethod: "Credit Card",
  },
  {
    id: "ORD-7891",
    customer: "Michael Chen",
    email: "mchen@email.com",
    product: "iPhone 15 Pro",
    amount: 1199.0,
    status: "shipped",
    date: "2026-02-15",
    paymentMethod: "PayPal",
  },
  {
    id: "ORD-7890",
    customer: "Emma Williams",
    email: "emma.w@email.com",
    product: "AirPods Pro 2",
    amount: 249.0,
    status: "processing",
    date: "2026-02-14",
    paymentMethod: "Credit Card",
  },
  {
    id: "ORD-7889",
    customer: "James Rodriguez",
    email: "jrodriguez@email.com",
    product: "Sony WH-1000XM5",
    amount: 349.99,
    status: "completed",
    date: "2026-02-14",
    paymentMethod: "Debit Card",
  },
  {
    id: "ORD-7888",
    customer: "Lisa Park",
    email: "lisa.park@email.com",
    product: "iPad Air M2",
    amount: 599.0,
    status: "shipped",
    date: "2026-02-14",
    paymentMethod: "Apple Pay",
  },
  {
    id: "ORD-7887",
    customer: "David Thompson",
    email: "dthompson@email.com",
    product: "Samsung S24 Ultra",
    amount: 1299.99,
    status: "cancelled",
    date: "2026-02-13",
    paymentMethod: "Credit Card",
  },
  {
    id: "ORD-7886",
    customer: "Anna Kowalski",
    email: "akowalski@email.com",
    product: "Nike Air Max 90",
    amount: 149.99,
    status: "completed",
    date: "2026-02-13",
    paymentMethod: "PayPal",
  },
  {
    id: "ORD-7885",
    customer: "Robert Kim",
    email: "rkim@email.com",
    product: "Dyson V15",
    amount: 749.99,
    status: "refunded",
    date: "2026-02-13",
    paymentMethod: "Credit Card",
  },
  {
    id: "ORD-7884",
    customer: "Sophie Martin",
    email: "smartin@email.com",
    product: 'MacBook Pro 16"',
    amount: 2499.0,
    status: "completed",
    date: "2026-02-12",
    paymentMethod: "Credit Card",
  },
  {
    id: "ORD-7883",
    customer: "Alex Turner",
    email: "aturner@email.com",
    product: "AirPods Pro 2",
    amount: 249.0,
    status: "processing",
    date: "2026-02-12",
    paymentMethod: "Google Pay",
  },
  {
    id: "ORD-7882",
    customer: "Maria Garcia",
    email: "mgarcia@email.com",
    product: "iPhone 15 Pro",
    amount: 1199.0,
    status: "shipped",
    date: "2026-02-12",
    paymentMethod: "Credit Card",
  },
  {
    id: "ORD-7881",
    customer: "Tom Baker",
    email: "tbaker@email.com",
    product: "Sony WH-1000XM5",
    amount: 349.99,
    status: "completed",
    date: "2026-02-11",
    paymentMethod: "PayPal",
  },
];
