import { createMiddlewareClient } from '@/app/utils/supabase'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // console.log('Middleware ejecutándose para:', request.nextUrl.pathname)
  
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createMiddlewareClient(request, supabaseResponse)

  // Verificar si el usuario está autenticado
  const { data: { user }, error } = await supabase.auth.getUser()
  
  // console.log('Middleware: User check result:', { user: !!user, error, userEmail: user?.email })
  
  if (!user) {
    // console.log('Middleware: No user found, redirecting to login')
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // Verificar roles específicos según la ruta
  const pathname = request.nextUrl.pathname

  if (pathname.startsWith('/home/admin')) {
    // Verificar si el usuario tiene rol de admin (role_id = 1)
    const { data: profile } = await supabase
      .from('profiles')
      .select('role_id')
      .eq('id', user.id)
      .single()

    if (!profile || profile.role_id !== 1) {
      // console.log('Middleware: User is not admin, redirecting')
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  } else if (pathname.startsWith('/home/user')) {
    // Verificar si el usuario tiene rol de user (role_id = 2)
    const { data: profile } = await supabase
      .from('profiles')
      .select('role_id')
      .eq('id', user.id)
      .single()

    if (!profile || profile.role_id !== 2) {
      // console.log('Middleware: User is not regular user, redirecting')
      return NextResponse.redirect(new URL('/auth/login?error=unauthorized', request.url))
    }
  } else if (pathname.startsWith('/home/requester')) {
    // Verificar si el usuario tiene rol de requester (role_id = 3)
    const { data: profile } = await supabase
      .from('profiles')
      .select('role_id')
      .eq('id', user.id)
      .single()

    if (!profile || profile.role_id !== 3) {
      // console.log('Middleware: User is not requester, redirecting')
      return NextResponse.redirect(new URL('/auth/login?error=unauthorized', request.url))
    }
  }

  // console.log('Middleware: User authenticated and authorized, allowing access')
  return supabaseResponse
}

export const config = {
  matcher: ['/home/:path*']
}
