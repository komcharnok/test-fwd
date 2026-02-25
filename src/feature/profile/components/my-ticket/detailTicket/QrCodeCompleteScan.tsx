import { TicketDetail } from "@/feature/profile/sections/types/ticket.type";
import ReturnCountdownCard from "./ReturnCountdownCard";
import QRCode from "react-qr-code";

const eventDate = "13 เม.ย 2569";

interface Prop {
  isLoading?: boolean;
  ticket: TicketDetail | null;
}

export default function QrCodeCompleteScan({ ticket }: Prop) {
  if (!ticket) {
    return (
      <div className="absolute inset-0 flex justify-center items-center">
        <p className="text-[16px] font-bold text-black">กำลังโหลด . . .</p>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex justify-center items-center">
      <div className="text-[13px] text-black text-center">
        <div className="flex flex-col items-center justify-center h-full w-full">
          <p className="text-[24px] md:text-[30px] font-bold w-full mt-2 text-[#183028]">
            {ticket?.code}
          </p>
          <ReturnCountdownCard show={false} time="05:32" />

          <div className="mt-2">
            <QRCode value={ticket?.code ?? ""} size={195} fgColor="#000" />
          </div>
          <p className="mt-2 font-bold text-[16px] text-gradient-to-b from-[#E87722] to-[#EE5817]">
            <span className="font-bold">สิทธิ์เข้างาน</span> {eventDate} นี้
          </p>
        </div>
      </div>
    </div>
  );
}
