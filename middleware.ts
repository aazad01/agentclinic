import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_POST_PATHS = ["/login"];

export default auth((req: NextRequest & { auth: unknown }) => {
  const path = req.nextUrl.pathname;
  if (!req.auth && req.method === "POST" && !PUBLIC_POST_PATHS.includes(path)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
