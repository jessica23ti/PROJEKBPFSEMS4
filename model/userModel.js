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
export const fetchByUserId = async (userId, tableName) => {
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .eq("user_id", userId); // ambil data yang user_id = userId

  if (error) {
    console.error("Error:", error.message);
    return;
  }

  console.log("Data user:", data);
  return data;
};
export const uploadImageToSupabase = async (file, userId) => {
  const fileExt = file.name.split(".").pop();
  const fileName = `${userId}-${Date.now()}.${fileExt}`;
  const filePath = `profile/${fileName}`;

  const { data, error } = await supabase.storage
    .from("gambar-profiles") // Nama bucket kamu
    .upload(filePath, file);

  if (error) {
    console.error("Upload gagal:", error.message);
    return null;
  }

  const { data: publicUrlData } = supabase.storage
    .from("gambar-profiles")
    .getPublicUrl(filePath);

  return publicUrlData.publicUrl;
};
export function subscribeToTable(tableName, userId, callback) {
  return supabase
    .channel(`${tableName}_changes`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: tableName,
        filter: `user_id=eq.${userId}`,
      },
      callback
    )
    .subscribe();
}
export async function deleteData(table, condition) {
  const { data, error } = await supabase.from(table).delete().match(condition);

  if (error) {
    throw new Error(`Gagal menghapus data dari ${table}: ${error.message}`);
  }

  return data;
}
