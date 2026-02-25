import { NextRequest, NextResponse } from "next/server";

export const middleware = async (request: NextRequest) => {
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/")) {
    return NextResponse.redirect(new URL("/portal", request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/", "/portal/:path*"],
};
