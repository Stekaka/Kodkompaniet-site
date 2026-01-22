import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const url = request.nextUrl.pathname
  
  // Hoppa över statiska filer helt - låt Next.js hantera dem
  if (
    url.startsWith('/_next/static') ||
    url.startsWith('/_next/image') ||
    url.startsWith('/_next/webpack') ||
    url.startsWith('/_next/chunks') ||
    url === '/favicon.ico' ||
    url.match(/\.(ico|png|jpg|jpeg|svg|gif|webp|css|js|woff|woff2|ttf|eot)$/i)
  ) {
    return NextResponse.next()
  }

  const response = NextResponse.next()

  // Säkerhetsheaders
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  
  // Content Security Policy
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'none';"
  )

  // Skydda mot common attacks
  const userAgent = request.headers.get('user-agent') || ''
  
  // Tillåt API-anrop från alla källor (inklusive curl)
  if (url.startsWith('/api/')) {
    return response
  }
  
  // Blockera kända attack tools (men tillåt SEO-bots och development tools) endast för icke-API requests
  // Tillåt development (localhost)
  const isLocalhost = request.nextUrl.hostname === 'localhost' || request.nextUrl.hostname === '127.0.0.1'
  
  if (!isLocalhost && !url.startsWith('/api/')) {
    if (
      !userAgent.includes('googlebot') &&
      !userAgent.includes('bingbot') &&
      !userAgent.includes('slurp') &&
      !userAgent.includes('duckduckbot') &&
      !userAgent.includes('baiduspider') &&
      !userAgent.includes('yandexbot') &&
      !userAgent.includes('lighthouse') &&
      !userAgent.includes('pagespeed') &&
      (
        userAgent.includes('sqlmap') ||
        userAgent.includes('nikto') ||
        userAgent.includes('nmap') ||
        (userAgent.includes('wget') && !userAgent.includes('bot')) ||
        (userAgent.includes('curl') && !userAgent.includes('bot')) ||
        userAgent.includes('python-requests')
      )
    ) {
      return new NextResponse('Access Denied', { status: 403 })
    }
  }

  // Skydda mot path traversal
  if (url.includes('..') || url.includes('~') || url.includes('//')) {
    return new NextResponse('Invalid Path', { status: 400 })
  }

  // Rate limiting för API endpoints
  if (url.startsWith('/api/')) {
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    // Här kan du implementera mer avancerad rate limiting
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - _next/webpack (webpack chunks)
     * - favicon.ico (favicon file)
     * - public files
     */
    '/((?!_next/static|_next/image|_next/webpack|_next/chunks|favicon.ico|.*\\.(?:ico|png|jpg|jpeg|svg|gif|webp|css|js|woff|woff2|ttf|eot)).*)',
  ],
}
