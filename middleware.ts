import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const WRITE_PATHS = [
  "/agents/*/add-complaint",
  "/agents/*/prescribe",
  "/agents/*/book",
];

export default auth((req: NextRequest & { auth: unknown }) => {
  // Protect server action POST requests — only for authenticated users
  // Read pages remain public for demo use
  if (!req.auth && req.method === "POST") {
    return NextResponse.redirect(new URL("/login", req.url));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
