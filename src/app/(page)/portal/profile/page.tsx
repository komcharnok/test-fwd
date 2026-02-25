import ProfilePage from "@/feature/profile/pages/profile.page";
import { getUserProfileWithTicket } from "@/common/service/profile.service";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSystemConfig } from "@/common/service/systemConfig.service";

export default async function Page() {
  const cookieStore = await cookies();
  const lineUid = cookieStore.get("lineUid")?.value;

  if (!lineUid) {
    redirect("/portal");
  }

  const [resUser, resSystem] = await Promise.all([
    getUserProfileWithTicket(lineUid),
    getSystemConfig(),
  ]);

  if (!resUser?.data) {
    redirect("/portal");
  }

  return (
    <ProfilePage
      lineUid={lineUid}
      initialData={resUser.data}
      systemConfig={resSystem.data?.[0] ?? null}
    />
  );
}
