"use client";

import { ReactNode } from "react";

export type TicketStatus =
  | "R_1"
  | "R_2"
  | "R_3"
  | "PRE_REGISTER"
  | "WALK_IN"
  | "Open"
  | "NotOpen"
  | "expired";

export function useTicketBadge() {
  const successWhite = () => (
    <span className="px-2 py-[3px] text-[14px] bg-white text-[#F27430] rounded-xl">
      รับสิทธิ์แล้ว
    </span>
  );

  const successOrange = () => (
    <span className="px-2 py-[3px] text-[14px] bg-[#F27430] text-white rounded-xl">
      รับสิทธิ์แล้ว
    </span>
  );

  const open = () => (
    <span className="px-2 py-[3px] text-[14px] bg-[#234137] text-white rounded-xl">
      เปิดลงทะเบียน
    </span>
  );

  const notOpen = () => (
    <span className="px-2 py-[3px] text-[14px] bg-[#E5E7EB] text-[#6B7280] rounded-xl">
      ยังไม่เปิดลงทะเบียน
    </span>
  );

  const expired = () => (
    <span className="px-2 py-[3px] text-[14px] bg-gradient-to-b from-[#09181D] to-[#183028] text-white rounded-xl">
      จำนวนสิทธิ์ครบแล้ว
    </span>
  );

  const badgeMap: Record<TicketStatus, ReactNode> = {
    R_1: successWhite(),
    R_2: successWhite(),
    R_3: successWhite(),
    PRE_REGISTER: successWhite(),

    WALK_IN: successOrange(),

    Open: open(),
    NotOpen: notOpen(),
    expired: expired(),
  };

  const getBadge = (status: TicketStatus) => {
    return badgeMap[status] ?? notOpen();
  };

  return { getBadge };
}
