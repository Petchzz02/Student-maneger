import { createClient } from "@supabase/supabase-js";

// นำค่าจาก Supabase Step 1 มาใส่ตรงนี้
const supabaseUrl = "https://lmodxsvjfmuftejokruf.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxtb2R4c3ZqZm11ZnRlam9rcnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4NzgzNTksImV4cCI6MjA3OTQ1NDM1OX0.TEFwtYFdF6Arc00bEwnUN57tsxCwJqAAf8xqhkJH1EI";

export const supabase = createClient(supabaseUrl, supabaseKey);
