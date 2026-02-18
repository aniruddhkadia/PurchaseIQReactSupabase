import { supabase } from "../lib/supabase";

export interface Customer {
  email: string;
  name: string;
  phone: string;
  city: string;
  state: string;
  totalSpend: number;
  orderCount: number;
  lastOrderDate: string;
}

const TABLE_NAME = "Ecom_antigravit_metrix_dashboard";

export const fetchCustomers = async (): Promise<Customer[]> => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(
      "Customer_Name, Email, Phone, City, State, Total_Amount_INR, Order_Date",
    );

  if (error) throw error;

  const customerMap: Record<string, Customer> = {};

  data.forEach((row) => {
    const email = row.Email || "unknown@email.com";
    if (!customerMap[email]) {
      customerMap[email] = {
        email,
        name: row.Customer_Name || "Unknown Customer",
        phone: row.Phone ? String(row.Phone) : "N/A",
        city: row.City || "N/A",
        state: row.State || "N/A",
        totalSpend: 0,
        orderCount: 0,
        lastOrderDate: row.Order_Date || "",
      };
    }

    customerMap[email].totalSpend += Number(row.Total_Amount_INR) || 0;
    customerMap[email].orderCount += 1;

    if (
      row.Order_Date &&
      (!customerMap[email].lastOrderDate ||
        row.Order_Date > customerMap[email].lastOrderDate)
    ) {
      customerMap[email].lastOrderDate = row.Order_Date;
    }
  });

  return Object.values(customerMap).sort((a, b) => b.totalSpend - a.totalSpend);
};
