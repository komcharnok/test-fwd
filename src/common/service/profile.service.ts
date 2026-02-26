// user.repo.ts

import { UserData } from "@/feature/profile/sections/types/profile.type";
import { supabaseClient } from "../integrations/supabase/supabase.client";
import { UpsertUserPayload } from "../types/common.type";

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

export async function upsertUserProfile(payload: UpsertUserPayload) {
  const {
    line_uid,
    age_range,
    consent,
    first_name,
    last_name,
    phone_number,
    register_type,
    gender,
  } = payload;

  const { data, error, status } = await supabaseClient
    .from("users")
    .upsert(
      {
        line_uid,
        first_name: first_name,
        last_name: last_name,
        phone_number: phone_number,
        age_range: age_range,
        gender,
        consent: consent,
        register_type,
      },
      {
        onConflict: "line_uid", 
      },
    )
    .select()
    .maybeSingle();

  if (error) {
    console.error("upsertUserProfile error:", error);
    return { data: null, error, status };
  }

  return {
    data,
    error: null,
    status,
  };
}
