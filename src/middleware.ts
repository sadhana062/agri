import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;
    
    const role = token?.role;

    // Route checks
    if (path.startsWith("/dashboard/farmer") && role !== "FARMER") {
      return NextResponse.redirect(new URL("/auth/login?error=UnauthorizedFarmer", req.url));
    }
    
    if (path.startsWith("/dashboard/company") && role !== "COMPANY_BUYER") {
      return NextResponse.redirect(new URL("/auth/login?error=UnauthorizedCompany", req.url));
    }
    
    if (path.startsWith("/dashboard/admin") && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/auth/login?error=UnauthorizedAdmin", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

// Match all routes starting with /dashboard
export const config = {
  matcher: ["/dashboard/:path*"],
};
