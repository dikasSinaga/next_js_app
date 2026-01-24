import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyTokenEdge } from './lib/auth-edge'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get('token')?.value;

  const protectedPaths = ['/dashboard', '/users'];
  const authPaths = ['/login', '/register'];

  const isProtected = protectedPaths.some(p => pathname.startsWith(p))
  const isAuthPage = authPaths.includes(pathname);

  let isTokenValid = false;

  if (token) {
    try {
      await verifyTokenEdge(token)
      isTokenValid = true;
    } catch { }
  }

  if (isProtected && !isTokenValid) {
    return NextResponse.redirect(
      new URL('/login', req.url)
    )
  }

  if (isAuthPage && isTokenValid) {
    return NextResponse.redirect(
      new URL('/dashboard', req.url)
    )
  }

  return NextResponse.next()
}

// protect halaman tertentu
export const config = {
  matcher: ["/dashboard/:path*", "/users/:path*", '/login', '/register'],
}