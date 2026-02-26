import RegisterPage from "@/feature/register/pages/register.page";
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
  const lineUid = cookieStore.get("lineUid")?.value;

  return <RegisterPage lineUid={lineUid ?? ""}/>;
}
