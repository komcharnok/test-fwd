import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { lineUid } = await request.json();

  if (!lineUid) {
    return NextResponse.json({ error: "missing lineUid" }, { status: 400 });
  }

  const cookieStore = await cookies();

  cookieStore.set("lineUid", lineUid, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
  });

  return NextResponse.json({ success: true });
}
