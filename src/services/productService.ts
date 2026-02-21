import { supabase } from "../lib/supabase";

export interface Product {
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  totalSold: number;
  totalRevenue: number;
  orderCount: number;
}

const TABLE_NAME = "Ecom_purchaseiq_metrix_dashboard";

export const fetchProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(
      "Product_SKU, Product_Name, Category, Unit_Price_INR, Quantity, Total_Amount_INR",
    );

  if (error) throw error;

  const productMap: Record<string, Product> = {};

  data.forEach((row) => {
    const sku = row.Product_SKU || "N/A";
    if (!productMap[sku]) {
      productMap[sku] = {
        sku,
        name: row.Product_Name || "Unknown Product",
        category: row.Category || "Other",
        unitPrice: Number(row.Unit_Price_INR) || 0,
        totalSold: 0,
        totalRevenue: 0,
        orderCount: 0,
      };
    }
    productMap[sku].totalSold += Number(row.Quantity) || 0;
    productMap[sku].totalRevenue += Number(row.Total_Amount_INR) || 0;
    productMap[sku].orderCount += 1;
  });

  return Object.values(productMap).sort(
    (a, b) => b.totalRevenue - a.totalRevenue,
  );
};
