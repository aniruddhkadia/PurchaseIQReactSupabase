import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://wkwyehhyishouerbialg.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indrd3llaGh5aXNob3VlcmJpYWxnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzExNDk2NjEsImV4cCI6MjA4NjcyNTY2MX0.S20Mt_xqqiwwuPR5a2nJyvOai969-poSon6Gy6g4a1k";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
