export const EVENT_ORDER = [1, 2, 3];

export const TICKET_TYPE_TEXT = {
  SPEEDY_GAME: "สิทธิ์เข้างานแบบ Speedy Game",
  PRE_REGISTER: "สิทธิ์เข้างานแบบ Pre Register ผ่าน Line OA",
  WALK_IN: "สิทธิ์เข้างานแบบ Walk-in",
} as const;

export const TICKET_STATUS_TEXT = {
  RECEIVED: "รับสิทธิ์แล้ว",
  OPEN: "เปิดลงทะเบียน",
  CLOSED: "ยังไม่เปิดลงทะเบียน",
  EXPIRED: "จำนวนสิทธิ์ครบแล้ว",
} as const;

export type TicketTypeText =
  (typeof TICKET_TYPE_TEXT)[keyof typeof TICKET_TYPE_TEXT];

export type TicketStatusText =
  (typeof TICKET_STATUS_TEXT)[keyof typeof TICKET_STATUS_TEXT];
