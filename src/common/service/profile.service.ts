// user.repo.ts

import { UserData } from "@/feature/profile/sections/types/profile.type";
import { supabaseClient } from "../integrations/supabase/supabase.client";

export async function getUserProfileWithTicket(line_uid: string) {
  const { data, error, status } = await supabaseClient
    .from("users")
    .select(
      `
      id,
      first_name,
      last_name,
      phone_number,
      ticket (
        id,
        user_id,
        type,
        code,
        event_id
      )
    `,
    )
    .eq("line_uid", line_uid)
    .maybeSingle(); // ⭐ สำคัญ

  if (error) {
    console.error("getUserProfileWithTicket error:", error);
    return { data: null, error, status };
  }

  return {
    data: {
      ...(data as UserData),
      ticket: data?.ticket ?? [],
    },
    error: null,
    status,
  };
}
