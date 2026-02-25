import { SystemConfig } from "@/common/types/common.type";
import { TICKET_STATUS_TEXT, TICKET_TYPE_TEXT } from "../constants/ticketBadge";
import { Ticket } from "../types/ticket.type";

export function getTicketBadgeStatus({
  ticket,
  systemConfig,
}: {
  ticket: Ticket;
  systemConfig: SystemConfig;
}) {
  if (["R_1", "R_2", "R_3"].includes(ticket.type)) {
    return {
      label: TICKET_STATUS_TEXT?.RECEIVED,
      type: TICKET_TYPE_TEXT?.SPEEDY_GAME,
      textColorBadge: "text-[#F27430]",
      textColorType: "text-white",
      bgColor: "bg-white",
      src: "/images/ticket/ticket-winner.svg",
    };
  }

  if (ticket.type === "PRE_REGISTER") {
    return {
      label: TICKET_STATUS_TEXT?.RECEIVED,
      type: TICKET_TYPE_TEXT?.PRE_REGISTER,
      textColorBadge: "text-[#F27430]",
      textColorType: "text-white",
      bgColor: "bg-white",
      src: "/images/ticket/ticket-winner.svg",
    };
  }

  if (ticket.type === "WALK_IN") {
    return {
      label: TICKET_STATUS_TEXT?.RECEIVED,
      type: TICKET_TYPE_TEXT?.WALK_IN,
      textColorBadge: "text-white",
      textColorType: "text-black",
      bgColor: "bg-[#F27430]",
      src: "/images/ticket/ticket-normal.svg",
    };
  }

  if (ticket.type === "non_ticket") {
    if (systemConfig.open_ticket) {
      return systemConfig.type === "PRE_REGISTER"
        ? {
            label: TICKET_STATUS_TEXT.OPEN,
            type: TICKET_TYPE_TEXT?.PRE_REGISTER,
                textColorBadge: "text-white",
            textColorType: "text-white",
            bgColor: "bg-[#234137]",
            src: "/images/ticket/ticket-winner.svg",
          }
        : {
            label: TICKET_STATUS_TEXT.OPEN,
            type: TICKET_TYPE_TEXT?.WALK_IN,
            textColorBadge: "text-white",
            textColorType: "text-black",
            bgColor: "bg-[#234137]",
            src: "/images/ticket/ticket-normal.svg",
          };
    }

    return systemConfig.type === "PRE_REGISTER"
      ? {
          label: TICKET_STATUS_TEXT.CLOSED,
          type: TICKET_TYPE_TEXT?.PRE_REGISTER,
          textColorBadge: "text-[#6B7280]",
          textColorType: "text-black",
          bgColor: "bg-[#E5E7EB]",
          src: "/images/ticket/ticket-dissible.svg",
        }
      : {
          label: TICKET_STATUS_TEXT.CLOSED,
          type: TICKET_TYPE_TEXT?.WALK_IN,
          textColorBadge: "text-[#6B7280]",
          textColorType: "text-black",
          bgColor: "bg-[#E5E7EB]",
          src: "/images/ticket/ticket-dissible.svg",
        };
  }

  if (ticket.type === "expire") {
    return {
      label: TICKET_STATUS_TEXT.EXPIRED,
      type: "",
      textColorBadge: "text-white",
      textColorType: "text-white",
      bgColor: "bg-gradient-to-b from-[#09181D] from-80% to-[#183028]",
      src: "/images/ticket/ticket-winner.svg",
    };
  }

  return {
    label: "ยังไม่เปิดลงทะเบียน",
    type:
      systemConfig.type === "PRE_REGISTER"
        ? TICKET_TYPE_TEXT?.PRE_REGISTER
        : TICKET_TYPE_TEXT?.WALK_IN,
    textColorBadge: "text-[#6B7280]",
    textColorType: "text-black",
    bgColor: "bg-[#E5E7EB]",
    src: "/images/ticket/ticket-dissible.svg",
  };
}
