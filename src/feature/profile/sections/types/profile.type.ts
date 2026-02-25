import { Ticket } from "./ticket.type";

export interface ITypeResponRegis {
  id: number;
  line_uid: string;
  first_name: string;
  user_id: string;
  last_name: string;
  gender: string;
  phone_number: string;
  age_range: string;
  consent: boolean;
  created_at: string;
}

export interface ITypeResResgister {
  data: ITypeResponRegis[];
  status: number;
}

export interface UserData {
  id?: number;
  first_name: string;
  last_name: string;
  phone_number: string;
  ticket: Ticket[];
}
