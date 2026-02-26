export interface SystemConfig {
  id: number;
  open_register: boolean | null;
  open_ticket: boolean | null;
  type: "PRE_REGISTER" | "WALK_IN";
  event_day: "1" | "2" | "3" | null;
  special_r1_status: boolean;
  special_r23_status: boolean | null;
}

export type UpsertUserPayload = {
  line_uid: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  age_range: string | number;
  gender: string;
  consent: boolean;
  register_type: string;
};
