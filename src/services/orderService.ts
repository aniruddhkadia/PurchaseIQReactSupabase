import { supabase } from "../lib/supabase";

export interface Order {
  id: string;
  customerName: string;
  productName: string;
  orderDate: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  orderStatus: "Pending" | "Confirmed" | "Shipped" | "Delivered";
  paymentStatus: "Paid" | "Unpaid" | "Pending";
  category?: string;
  city?: string;
  state?: string;
}

const TABLE_NAME = "Ecom_antigravit_metrix_dashboard";

// Mapping DB to UI
const mapOrderFromDB = (row: any): Order => ({
  id: row.Order_ID,
  customerName: row.Customer_Name || "Unknown Customer",
  productName: row.Product_Name || "Unknown Product",
  orderDate: row.Order_Date,
  quantity: Number(row.Quantity) || 0,
  unitPrice: Number(row.Unit_Price_INR) || 0,
  totalPrice: Number(row.Total_Amount_INR) || 0,
  orderStatus: (row.Order_Status as any) || "Pending",
  paymentStatus: "Paid", // Defaulting to Paid as the table doesn't have this yet
  category: row.Category,
  city: row.City,
  state: row.State,
});

// Mapping UI to DB
const mapOrderToDB = (order: Partial<Order>): any => {
  const dbRow: any = {};
  if (order.id) dbRow.Order_ID = order.id;
  if (order.customerName) dbRow.Customer_Name = order.customerName;
  if (order.productName) dbRow.Product_Name = order.productName;
  if (order.orderDate) dbRow.Order_Date = order.orderDate;
  if (order.quantity !== undefined) dbRow.Quantity = order.quantity;
  if (order.unitPrice !== undefined) dbRow.Unit_Price_INR = order.unitPrice;
  if (order.totalPrice !== undefined) dbRow.Total_Amount_INR = order.totalPrice;
  if (order.orderStatus) dbRow.Order_Status = order.orderStatus;
  if (order.category) dbRow.Category = order.category;
  if (order.city) dbRow.City = order.city;
  if (order.state) dbRow.State = order.state;
  return dbRow;
};

export const fetchOrders = async (
  options: {
    searchTerm?: string;
    dateRange?: { start: string; end: string };
    status?: string;
    limit?: number;
    offset?: number;
  } = {},
): Promise<{ data: Order[]; count: number }> => {
  let query = supabase.from(TABLE_NAME).select("*", { count: "exact" });

  if (options.searchTerm) {
    query = query.or(
      `Customer_Name.ilike.%${options.searchTerm}%,Product_Name.ilike.%${options.searchTerm}%,Order_ID.ilike.%${options.searchTerm}%`,
    );
  }

  if (options.dateRange?.start && options.dateRange?.end) {
    query = query
      .gte("Order_Date", options.dateRange.start)
      .lte("Order_Date", options.dateRange.end);
  }

  if (options.status && options.status !== "All") {
    query = query.ilike("Order_Status", options.status);
  }

  query = query.order("Order_Date", { ascending: false });

  if (options.limit) {
    const from = options.offset || 0;
    const to = from + options.limit - 1;
    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) throw error;

  return {
    data: (data || []).map(mapOrderFromDB),
    count: count || 0,
  };
};

export const createOrder = async (order: Omit<Order, "id">): Promise<Order> => {
  const dbRow = mapOrderToDB(order);
  // Generate a temporary ID if needed, though Supabase PK usually handles it
  // This table has Order_ID as text PK, might need a uuid
  dbRow.Order_ID = crypto.randomUUID();

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert([dbRow])
    .select();
  if (error) throw error;
  return mapOrderFromDB(data[0]);
};

export const updateOrder = async (
  id: string,
  updates: Partial<Order>,
): Promise<Order> => {
  const dbRow = mapOrderToDB(updates);
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(dbRow)
    .eq("Order_ID", id)
    .select();
  if (error) throw error;
  return mapOrderFromDB(data[0]);
};

export const deleteOrder = async (id: string): Promise<void> => {
  const { error } = await supabase.from(TABLE_NAME).delete().eq("Order_ID", id);
  if (error) throw error;
};
