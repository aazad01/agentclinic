import { auth } from "@/auth";

// Server actions guard themselves with requireAuth().
// Middleware only enforces session for the /dashboard route.
export default auth((req) => {
  const path = req.nextUrl.pathname;
  if (!req.auth && path === "/dashboard") {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", path);
    return Response.redirect(loginUrl);
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
