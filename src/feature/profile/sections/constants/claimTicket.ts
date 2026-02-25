export const CLAIM_TICKET_TITLES = [
  "คุณทราบข่าวคอนเสิร์ต FWD Music Live Fest 4 จากช่องทางใด?",
  "ศิลปินที่ทำให้คุณอยากมาร่วมงาน FWD Music Live Fest 4 คือศิลปินใดบ้าง",
  "ยืนยันว่าคุณไม่ใช่โปรแกรมอัตโนมัติ",
] as const;

export const CLAIM_TICKET_DATA = {
  source: [
    "จากเพื่อนๆ",
    "จากโซเชียลมีเดียของศิลปิน",
    "จาก X/Twitter ของ FWD",
    "จาก Youtube ของ FWD",
    "จาก TikTok ของ FWD",
    "จาก Instagram ของ FWD",
    "จากช่องทางอื่นๆ",
  ],
  artistsByDay: {
    1: [
      "DAOU",
      "4EVE",
      "TATTOO COLOUR",
      "WOLF HOWL HARMONY",
      "SCHOOL BAND (แดนสนธยา)",
      "ZOLAR",
    ],
    2: [
      "THE TOYS",
      "FOOL STEP",
      "TILLY BIRDS",
      "THREE MAN DOWN",
      "SCHOOL BAND (หางนกยูง)",
      "EMPRESS",
    ],
    3: [
      "PROXIE",
      "MINDY",
      "PERSES",
      "PRETZELLE",
      "Jeff Satur",
      "SCHOOL BAND (ONELAMORE)",
    ],
  },
} as const;
