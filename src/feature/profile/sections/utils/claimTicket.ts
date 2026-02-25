// claimTicket.utils.ts

import { SystemConfig } from "@/common/types/common.type";
import {
  CLAIM_TICKET_DATA,
  CLAIM_TICKET_TITLES,
} from "../constants/claimTicket";

export function getStepContent(next: number, systemConfig: SystemConfig) {
  if (next === 1) {
    return {
      title: CLAIM_TICKET_TITLES[0],
      dataArray: CLAIM_TICKET_DATA.source,
    };
  }

  if (next === 2) {
    const day = systemConfig.event_day;

    return {
      title: CLAIM_TICKET_TITLES[1],
      dataArray: day != null ? (CLAIM_TICKET_DATA.artistsByDay[day] ?? []) : [],
    };
  }

  if (next === 3) {
    return {
      title: CLAIM_TICKET_TITLES[2],
      dataArray: [],
    };
  }

  return { title: "", dataArray: [] };
}

export function getStepKey(next: number): "source" | "artists" {
  if (next === 1) return "source";
  if (next === 2) return "artists";
  return "source";
}
