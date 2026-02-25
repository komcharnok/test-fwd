import { supabaseClient } from "../integrations/supabase/supabase.client";
import { SystemConfig } from "../types/common.type";

export async function getSystemConfig() {
  const { data, error, status } = await supabaseClient
    .from("system_config") // ⭐ ใช้ underscore
    .select("*");

  return {
    data: (data as SystemConfig[]) ?? null,
    error,
    status,
  };
}
