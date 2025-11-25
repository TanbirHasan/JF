// middleware.ts
import { NextRequest, NextResponse } from "next/server";

// Protected routes (require login)
const PROTECTED_PATHS = [
  "/dashboard",
  "/profile",
  "/donations",
];

// Protected dynamic routes: /projects/:id/donate
const PROTECTED_DYNAMIC = [/^\/projects\/\d+\/donate/];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const accessToken = req.cookies.get("access_token")?.value;

  const isProtected =
    PROTECTED_PATHS.some((p) => pathname.startsWith(p)) ||
    PROTECTED_DYNAMIC.some((pattern) => pattern.test(pathname));

  // --------------------------
  // 1. PROTECT PRIVATE ROUTES
  // --------------------------
  if (isProtected) {
    if (!accessToken) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // --------------------------
  // 2. PREVENT LOGGED-IN USERS FROM GOING TO LOGIN/REGISTER
  // --------------------------
  const authPages = ["/login", "/register", "/connexion", "/inscription"];

  if (authPages.includes(pathname) && accessToken) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Default
  return NextResponse.next();
}

// Match only the routes we care about in middleware
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/create-project",
    "/projects/create",
    "/projects/:path*/donate",
    "/profile/:path*",
    "/donations/:path*",
    "/login",
    "/register",
    "/connexion",
    "/inscription",
  ],
};
