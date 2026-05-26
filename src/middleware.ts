import { NextRequest, NextResponse } from "next/server"
import { SESSION_COOKIE, SESSION_VALUE } from "@/lib/session"

export function middleware(req: NextRequest) {
  const session = req.cookies.get(SESSION_COOKIE)?.value
  if (session !== SESSION_VALUE) {
    const loginUrl = new URL("/admin/login", req.url)
    loginUrl.searchParams.set("redirect", req.nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/panel", "/admin/panel/:path*"],
}
