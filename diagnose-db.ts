import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://wkwyehhyishouerbialg.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indrd3llaGh5aXNob3VlcmJpYWxnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzExNDk2NjEsImV4cCI6MjA4NjcyNTY2MX0.S20Mt_xqqiwwuPR5a2nJyvOai969-poSon6Gy6g4a1k";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test(startDate: string, endDate: string) {
  console.log(`Testing query with start: "${startDate}", end: "${endDate}"`);

  let query = supabase.from("Ecom_antigravit_metrix_dashboard").select("*");

  if (startDate && endDate) {
    query = query.gte("Order_Date", startDate).lte("Order_Date", endDate);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error:", error);
    return;
  }

  console.log("Data returned count:", data?.length || 0);
  if (data && data.length > 0) {
    console.log("First row Order_Date:", data[0].Order_Date);
  }
}

async function run() {
  await test("", ""); // Check "All Time"
  await test("2025-01-01", "2025-12-31"); // Check 2025
}

run();
