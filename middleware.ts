import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

const roleRoutes: Record<string, string> = {
  "/admin": "admin",
  "/supplier": "supplier",
};

const authOnlyRoutes = ["/cart"];
const authPages = ["/login", "/register"];

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // Redirect authenticated users away from login/register
  if (authPages.some((p) => pathname.startsWith(p)) && token) {
    const role = token.role as string;
    if (role === "admin") return NextResponse.redirect(new URL("/admin", req.url));
    if (role === "supplier") return NextResponse.redirect(new URL("/supplier", req.url));
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Check role-protected routes
  for (const [route, requiredRole] of Object.entries(roleRoutes)) {
    if (pathname.startsWith(route)) {
      if (!token) return NextResponse.redirect(new URL("/login", req.url));
      if (token.role !== requiredRole) {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    }
  }

  // Check auth-only routes
  if (authOnlyRoutes.some((r) => pathname.startsWith(r)) && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/supplier/:path*", "/cart/:path*", "/login", "/register"],
};
