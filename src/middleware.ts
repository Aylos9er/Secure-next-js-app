import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export default withAuth(
  function middleware(req: NextRequest) {
    // Add security headers
    const response = NextResponse.next()
    
    // CSRF Protection
    response.headers.set("X-CSRF-Protection", "1; mode=block")
    
    // XSS Protection
    response.headers.set("X-XSS-Protection", "1; mode=block")
    
    // Prevent clickjacking
    response.headers.set("X-Frame-Options", "DENY")
    
    // Strict Transport Security
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    )
    
    // Content Security Policy
    response.headers.set(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-ancestors 'none';"
    )
    
    // Referrer Policy
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin")
    
    // Permissions Policy
    response.headers.set(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=(), interest-cohort=()"
    )

    return response
  },
  {
    callbacks: {
      authorized: ({ req, token }) => {
        // Protect all routes except public ones
        const path = req.nextUrl.pathname
        const publicPaths = ["/login", "/register", "/"]
        
        if (publicPaths.includes(path)) {
          return true
        }

        return !!token
      },
    },
  }
)

// Specify which routes to protect
export const config = {
  matcher: [
    // Protected routes
    "/dashboard/:path*",
    "/api/:path*",
    
    // Exclude public routes
    "/((?!login|register|api/auth).*)",
  ],
}
