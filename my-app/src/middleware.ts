import createMiddleware from "next-intl/middleware";
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ============================================
// Middleware combiné pour i18n et auth
// ============================================

// Configuration i18n
const intlMiddleware = createMiddleware({
  locales: ["fr", "ar"],
  defaultLocale: "fr",
  localePrefix: "always",
});

// Configuration auth
const authMiddleware = withAuth(
  function onSuccess(req) {
    return intlMiddleware(req);
  },
  {
    callbacks: {
      authorized({ req, token }) {
        // Routes protégées
        const protectedPaths = [
          "/dashboard",
          "/host",
          "/admin",
          "/bookings",
          "/messages",
          "/profile",
        ];
        
        const pathname = req.nextUrl.pathname;
        const isProtected = protectedPaths.some((path) =>
          pathname.includes(path)
        );
        
        if (isProtected && !token) {
          return false;
        }
        
        // Routes admin uniquement
        if (pathname.includes("/admin") && token?.role !== "ADMIN" && token?.role !== "SUPER_ADMIN") {
          return false;
        }
        
        return true;
      },
    },
    pages: {
      signIn: "/auth/login",
    },
  }
);

// Middleware principal
export default function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  
  // Exclure les routes API et les fichiers statiques
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }
  
  // Appliquer le middleware i18n pour toutes les routes
  return intlMiddleware(req);
}

// Configuration du matcher
export const config = {
  matcher: [
    // Routes i18n
    "/",
    "/(fr|ar)/:path*",
    
    // Routes protégées
    "/dashboard/:path*",
    "/host/:path*",
    "/admin/:path*",
    "/bookings/:path*",
    "/messages/:path*",
    "/profile/:path*",
  ],
};
