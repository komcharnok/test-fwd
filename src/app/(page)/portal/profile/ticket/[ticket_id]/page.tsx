import { getTicketDetailByCode } from "@/common/service/ticket.service";
import UserTicketDetail from "@/feature/profile/components/my-ticket/detailTicket/UserTicketDetail";
import { cookies } from "next/headers";

interface PageProps {
  params: Promise<{
    ticket_id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const cookieStore = await cookies();
  const lineUid = cookieStore.get("lineUid")?.value;
  const { ticket_id } = await params;

  const { data: ticket } = await getTicketDetailByCode({
    code: ticket_id,
    lineUid: lineUid || "",
  });

  return <UserTicketDetail ticket={ticket} lineUid={lineUid || ""} />;
}
