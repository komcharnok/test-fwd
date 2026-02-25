import { SystemConfig } from "@/common/types/common.type";
import { TicketBadgeInfo } from "../../components/my-ticket/listTicket/TicketList";

export type TicketType =
  | "R_1"
  | "R_2"
  | "R_3"
  | "PRE_REGISTER"
  | "WALK_IN"
  | "disabled"
  | "expire"
  | "non_ticket";

export type TicketBadge = {
  label: string;
  textColor: string;
  bgColor: string;
};

export interface Ticket {
  id: number;
  code: string;
  type: TicketType;
  user_id: number;
  event_id: number;
}

export const ARROW_TEXT_COLOR_MAP = {
  PRE_REGISTER: "text-white",
  WALK_IN: "text-[#E1580E]",
} as const;

export type TicketContextProps = {
  ticket: Ticket;
  systemConfig: SystemConfig;
  configTicket: TicketBadgeInfo;
  index: number;
};

export interface TicketUser {
  first_name: string;
  last_name: string;
}

export interface TicketDetail {
  id: number;
  user_id: number;
  type: string;
  code: string;
  event_id: number;
  users: TicketUser | null;
}

export interface PropsTicketDetail {
  ticket: TicketDetail | null;
  handleRefresh: () => void;
}
