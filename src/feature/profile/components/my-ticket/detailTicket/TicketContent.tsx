import Image from "next/image";
import QrCodeCompleteScan from "./QrCodeCompleteScan";
import { TicketDetail } from "@/feature/profile/sections/types/ticket.type";
import { RotateCw } from "lucide-react";
import GiftBadge from "./GiftBadge";

interface PropType {
  ticket: TicketDetail | null;
  handleRefresh: () => void;
}

export default function TicketContent({ ticket, handleRefresh }: PropType) {
  return (
    <div className="flex flex-col justify-center items-center w-full grow">
      <div className={`relative w-[270px] h-[320px] `}>
        <Image
          src="/images/ticket/bg-ticket.png"
          alt="bgqrcodenotdrop"
          layout="fill"
          objectFit=""
          className=""
        />
        <GiftBadge status="eligible" />
        <QrCodeCompleteScan ticket={ticket} />
      </div>
      <div className="flex flex-col justify-center items-center mt-2">
        <h2>{`234`}</h2>
        <button
          className="flex justify-center items-center gap-1.5 active:scale-95 transition-transform duration-200"
          onClick={handleRefresh}
        >
          <RotateCw />
          รีเฟรช QR Code
        </button>
        <button
          onClick={() => {}}
          className="p-4 w-full rounded-lg  custom-font-size-16 text-center text-[#E1580E] bg-white mt-3 active:scale-95 transition-transform duration-200"
        >
          ออกและไม่กลับเข้างานอีก
        </button>
      </div>
    </div>
  );
}
