import { TicketDetail } from "@/feature/profile/sections/types/ticket.type";
import { supabaseClient } from "../integrations/supabase/supabase.client";

export async function getTicketDetailByCode({
  code,
  lineUid,
}: {
  code: string;
  lineUid: string;
}) {
  const { data, error, status } = await supabaseClient
    .from("ticket")
    .select(
      `
      id,
      user_id,
      type,
      code,
      event_id,
      users!inner (
        first_name,
        last_name,
        line_uid
      )
    `,
    )
    .eq("code", code)
    .eq("users.line_uid", lineUid) // ⭐ filter owner
    .maybeSingle();

  if (error) {
    console.error("getTicketDetailByCode error:", error);
    return { data: null, error, status };
  }

  return {
    data: data as TicketDetail | null,
    error,
    status,
  };
}
