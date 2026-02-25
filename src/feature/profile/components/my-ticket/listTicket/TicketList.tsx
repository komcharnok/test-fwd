"use client";

import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import { SystemConfig } from "@/common/types/common.type";
import { useModal } from "@/common/components/templates/modal/ModalContext";
import ClaimTicket from "./ClaimTicket";
import { TicketContextProps } from "@/feature/profile/sections/types/ticket.type";
import { EVENT_ORDER } from "@/feature/profile/sections/constants/ticketBadge";
import { getTicketBadgeStatus } from "@/feature/profile/sections/utils/getTicketBadge";
import { useRouter } from "next/navigation";
import { UserData } from "@/feature/profile/sections/types/profile.type";
import LoadingComponent from "@/common/components/templates/Loading";
import clsx from "clsx";

interface TicketListProps {
  data: UserData | null;
  systemConfig: SystemConfig;
}

export type TicketBadgeInfo = {
  label: string;
  type: string;
  textColorBadge: string;
  textColorType: string;
  bgColor: string;
  src: string;
};

export default function TicketList({ data, systemConfig }: TicketListProps) {
  const { openModal } = useModal();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleClick = useCallback(
    (value: TicketContextProps) => {
      const { ticket } = value;

      if (!ticket) return;

      if (ticket.type === "non_ticket") {
        return openModal(<ClaimTicket {...value} />);
      } else {
        setLoading(true);
        router.push(`/portal/profile/ticket/${ticket.code}`);
        return;
      }
    },
    [openModal, router],
  );

  const tickets = useMemo(() => {
    const userTickets = data?.ticket ?? [];

    const ticketMapByEvent = new Map(userTickets.map((t) => [t.event_id, t]));

    return EVENT_ORDER.map((eventId) => {
      return (
        ticketMapByEvent.get(eventId) ?? {
          id: -eventId,
          type: "non_ticket" as const,
          code: "",
          user_id: 0,
          event_id: eventId,
        }
      );
    });
  }, [data?.ticket]);

  return (
    <>
      {/* ticket card map list */}
      <div className="relative flex flex-col gap-3">
        {tickets.map((ticket, index) => {
          const configTicket = getTicketBadgeStatus({ ticket, systemConfig });
          const dissibleTicket =
            !systemConfig.open_ticket && ticket.type === "non_ticket";

          const propObj = {
            configTicket,
            ticket,
            systemConfig,
            index,
          };

          return (
            <button
              key={ticket.id}
              disabled={dissibleTicket}
              onClick={() => handleClick(propObj)}
              className="relative w-full transform transition-all duration-150 ease-out active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
            >
              <Image
                src={configTicket.src}
                alt="ticket"
                width={500}
                height={200}
                className="w-full h-auto"
              />

              <div className="absolute inset-0 flex flex-col gap-1  justify-center p-4 text-white text-left ">
                {/* badge status ticket */}
                <div className="">
                  <span
                    className={`px-2 py-[1px] text-[14px] rounded-xl ${configTicket.bgColor} ${configTicket.textColorBadge}`}
                  >
                    {configTicket.label}
                  </span>
                </div>

                {/* label type ticket */}
                <div className="">
                  <p
                    className={`font-bold text-[12px] md:text-[13px] w-[250px] ${configTicket.textColorType}`}
                  >
                    {configTicket.type}
                  </p>
                </div>

                {/* date event ticket  */}
                <p
                  className={`text-[12px] md:text-[14px] ${configTicket.textColorType}`}
                >
                  สิทธิ์สำหรับวันที่ {13 + index} เม.ย
                </p>

                {/* arrow ticket */}
                <span className="absolute right-0 mt-10 transition-transform duration-200">
                  <span
                    className={clsx(
                      "block text-[10px] w-[70px] text-center rounded-lg",
                      configTicket.textColorType,
                    )}
                  >
                    {ticket.type === "non_ticket" ? "ลงทะเบียน" : "ดู QR-code"}
                  </span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* loading */}
      {loading && <LoadingComponent />}
    </>
  );
}
