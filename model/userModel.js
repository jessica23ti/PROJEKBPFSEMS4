import { supabase } from "../supabaseClient";

export async function getCurrentUserId() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error) {
    console.error("Gagal ambil user:", error.message);
    return null;
  }
  return user?.id || null;
}
