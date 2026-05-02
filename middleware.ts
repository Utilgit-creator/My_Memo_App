import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

/** Edge에서 Prisma를 끌어오지 않으려면 `auth()` 대신 JWT만 검사합니다. */
export async function middleware(request: NextRequest) {
  const secret = process.env.AUTH_SECRET
  if (!secret) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[auth] AUTH_SECRET이 없습니다. .env.example을 참고해 설정하면 로그인 보호가 켜집니다."
      )
    }
    return NextResponse.next()
  }

  const token = await getToken({ req: request, secret })
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/api/")) {
    return NextResponse.next()
  }

  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    if (token) {
      return NextResponse.redirect(new URL("/", request.url))
    }
    return NextResponse.next()
  }

  if (pathname === "/" && !token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
