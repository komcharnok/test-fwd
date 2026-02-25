import LogoFWD from "@/common/components/templates/LogoFWD";
import { TicketDetail } from "@/feature/profile/sections/types/ticket.type";

interface PropType {
  ticket: TicketDetail | null;
}

const TICKET_TYPE_LABEL: Record<string, string> = {
  R_1: "Speedy Game",
  R_2: "Pre-register",
};

export default function TicketHero({ ticket }: PropType) {
  if (!ticket) return null;

  const { code, type, users } = ticket;

  const ticketTypeLabel = TICKET_TYPE_LABEL[type] ?? "Walk-in";

  return (
    <div className="flex flex-col items-center gap-4">
      <LogoFWD />

      <div className="flex flex-col items-center gap-3 text-center">
        <div className="custom-font-size-24-bold">ยินดีด้วย!</div>

        <div className="text-[14px] md:text-[16px]">
          {`หมายเลขสิทธิ์ของคุณคือ ${code} (${ticketTypeLabel})`}
        </div>

        <div className="custom-font-size-18">
          {users?.first_name} {users?.last_name}
        </div>
      </div>
    </div>
  );
}
