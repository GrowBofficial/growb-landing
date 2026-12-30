import { NextResponse, type NextRequest } from "next/server";
import { resolveFramingHeaders } from "@/lib/security-headers";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const { contentSecurityPolicy, xFrameOptions } = resolveFramingHeaders({
    pathname: request.nextUrl.pathname,
    searchParams: request.nextUrl.searchParams,
    isDev: process.env.NODE_ENV !== "production",
    reportFrameAncestorsEnv: process.env.REPORT_FRAME_ANCESTORS,
  });

  response.headers.set("Content-Security-Policy", contentSecurityPolicy);

  if (xFrameOptions) {
    response.headers.set("X-Frame-Options", xFrameOptions);
  } else {
    response.headers.delete("X-Frame-Options");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
