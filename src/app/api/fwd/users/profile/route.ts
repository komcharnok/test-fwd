import { NextRequest, NextResponse } from "next/server";
import { getUserProfileWithTicket } from "@/common/service/profile.service";

async function fetchUserProfileWithTicket(line_uid: string) {
  if (!line_uid) {
    return { error: "missing line_uid", status: 400 };
  }

  try {
    const { data, error } = await getUserProfileWithTicket(line_uid);

    if (error) throw new Error(error.message);

    return { data, status: 200 };
  } catch (err: any) {
    return {
      error: err.message || "Internal Server Error",
      status: 500,
    };
  }
}

export async function GET(request: NextRequest) {
  try {
    const line_uid = request.nextUrl.searchParams.get("line_uid");

    const result = await fetchUserProfileWithTicket(line_uid ?? "");

    return NextResponse.json(result, {
      status: result.status,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
