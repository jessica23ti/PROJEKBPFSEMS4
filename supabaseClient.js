// supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://asyrchatoamcnyzrnbkr.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzeXJjaGF0b2FtY255enJuYmtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTAyNDYyNDUsImV4cCI6MjA2NTgyMjI0NX0.zBmiYK58vSNPQXlUcl3O52H7_-SC_MByhET3oWfcjb0";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

