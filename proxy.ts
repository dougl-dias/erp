import { NextResponse } from "next/server"
import { auth } from "@/auth"

const authRoutes = ["/login"]

export default auth((request) => {
  const { nextUrl } = request
  const isLoggedIn = Boolean(request.auth)
  const isAuthRoute = authRoutes.some((route) => nextUrl.pathname.startsWith(route))

  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
