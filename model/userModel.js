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

export const fetchByUserField = async (FieldID, tableName, key) => {
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .eq(FieldID, key)
    .single(); // langsung ambil 1 record

  if (error) {
    console.error("Error:", error.message);
    return null;
  }

  console.log("Data user:", data);
  return data;
};
export const fetchByUserFieldAllKey = async (FieldID, tableName, key) => {
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .eq(FieldID, key);

  if (error) {
    console.error("Error:", error.message);
    return null;
  }

  console.log("Data user:", data);
  return data;
};

export const uploadImageToSupabase = async (file, userId) => {
  if (!file || !userId) {
    console.error("File dan userId wajib diisi.");
    return null;
  }

  try {
    const fileExt = file.name.split(".").pop();
    const fileName = `${userId}-${Date.now()}.${fileExt}`;
    const filePath = `profile/${fileName}`;

    const { data, error } = await supabase.storage
      .from("gambar-profiles")
      .upload(filePath, file);

    if (error) {
      console.error("Upload gagal:", error.message);
      return null;
    }

    const { data: publicUrlData, error: urlError } = supabase.storage
      .from("gambar-profiles")
      .getPublicUrl(filePath);

    if (urlError) {
      console.error("Gagal mendapatkan public URL:", urlError.message);
      return null;
    }

    return publicUrlData.publicUrl;
  } catch (err) {
    console.error("Terjadi kesalahan saat upload:", err);
    return null;
  }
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

export const getProfileImageUrl = async (userId, bucketName) => {
  if (!userId) {
    console.error("userId tidak boleh kosong.");
    return null;
  }

  const { data: list, error } = await supabase.storage
    .from(bucketName)
    .list("profile", { limit: 100 }); // kamu bisa naikkan limit jika perlu

  if (error) {
    console.error("Gagal mengambil daftar file:", error.message);
    return null;
  }

  const file = list.find((item) => item.name.startsWith(userId));

  if (!file) {
    console.warn("Tidak ditemukan gambar untuk userId:", userId);
    return null;
  }

  const filePath = `profile/${file.name}`;

  const { data: publicUrlData, error: urlError } = supabase.storage
    .from(bucketName)
    .getPublicUrl(filePath);

  if (urlError) {
    console.error("Gagal mendapatkan public URL:", urlError.message);
    return null;
  }

  return publicUrlData.publicUrl;
};
export async function updateDataSupabase({ table, formData, user_id_column }) {
  const user_id = await getCurrentUserId();
  if (!user_id) return { error: "User belum login" };

  const { id, ...fieldsToUpdate } = formData;

  const { data, error } = await supabase
    .from(table)
    .update(fieldsToUpdate)
    .match({
      id,
      [user_id_column]: user_id,
    });

  return { data, error };
}
export const handleSignOut = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Error saat logout:", error.message);
  } else {
    console.log("Berhasil logout");
    // Arahkan ke halaman login, beranda, dsb
    window.location.href = "/Login"; // sesuaikan dengan routing kamu
  }
};
export const handleSignOut2 = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Error saat logout:", error.message);
  } else {
    console.log("Berhasil logout");
    // Arahkan ke halaman login, beranda, dsb
    window.location.href = "/"; // sesuaikan dengan routing kamu
  }
};

export const deleteDataById = async (tableName, id) => {
  const { error } = await supabase.from(tableName).delete().eq("id", id); // Filter berdasarkan kolom id

  if (error) {
    console.error("Gagal menghapus data:", error.message);
    return false;
  } else {
    console.log(`Data dengan id ${id} berhasil dihapus`);
    return true;
  }
};

export const fetchDataFromSupabases = async (tableName, columns = "*") => {
  try {
    const columnString = Array.isArray(columns) ? columns.join(", ") : columns;

    const { data, error } = await supabase.from(tableName).select(columnString);

    if (error) {
      console.error("Error fetching data:", error.message);
      return [];
    }
    return data;
  } catch (err) {
    console.error("Unexpected error:", err);
    return [];
  }
};
