"use client";

import Card from "@/common/components/templates/Card";
import { TicketDetail } from "@/feature/profile/sections/types/ticket.type";
import ArrowTicketDetail from "./ArrowTicketDetail";
import TicketHero from "./TicketHero";
import TicketContent from "./TicketContent";
import TicketFooter from "./TicketFooter";
import { useCallback, useState } from "react";
import { getTicketDetailByCode } from "@/common/service/ticket.service";
import { useDispatch } from "@/common/redux/hooks";
import { loadingSlice } from "@/common/redux/slice/loading.slice";

interface Props {
  ticket: TicketDetail | null;
  lineUid: string;
}

export default function UserTicketDetail({ ticket, lineUid }: Props) {
  const dispatch = useDispatch();

  const [dataTicket, setDataTicket] = useState<TicketDetail | null>(ticket);
  const ticketCode = dataTicket?.code;

  const asyncTicketDetailByCode = useCallback(async () => {
    if (!ticketCode) return;

    try {
      dispatch(loadingSlice.actions.setLoading(true));
      const res = await getTicketDetailByCode({
        code: ticketCode,
        lineUid: lineUid || "",
      });

      if (res.status === 200) {
        setDataTicket(res.data);
      }
    } catch (error) {
      console.error("Error fetching ticket detail:", error);
    } finally {
      dispatch(loadingSlice.actions.setLoading(false));
    }
  }, [dispatch, lineUid, ticketCode]);

  return (
    <Card>
      {/* back btn */}
      <ArrowTicketDetail />

      <div className="flex text-white shrink flex-col gap-4 items-center pb-4">
        {/* header user info */}
        <TicketHero ticket={dataTicket} />

        {/* content qrcode */}
        <TicketContent
          ticket={dataTicket}
          handleRefresh={asyncTicketDetailByCode}
        />

        {/* footer  ticket */}
        <TicketFooter />
      </div>
    </Card>
  );
}
