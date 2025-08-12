// ========================================
// MIDDLEWARE PARA MULTI-TENANCY
// ========================================
// Este middleware detecta o subdomínio da requisição e injeta
// o contexto da company atual para todas as rotas

import { NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
    const { hostname } = request.nextUrl

    // ========================================
    // DETECTAR SUBDOMÍNIO
    // ========================================
    // Verificar tanto o hostname quanto o header x-forwarded-host
    let subdomain = hostname.split('.')[0]
    const forwardedHost = request.headers.get('x-forwarded-host')

    console.log('🔍 Middleware - Hostname:', hostname)
    console.log('🔍 Middleware - Forwarded Host:', forwardedHost)

    // Se temos um forwarded-host, usar ele para detectar o subdomain
    if (forwardedHost && forwardedHost.includes('.')) {
        subdomain = forwardedHost.split('.')[0]
        console.log('🔍 Middleware - Subdomain detectado via forwarded-host:', subdomain)
    } else {
        console.log('🔍 Middleware - Subdomain detectado via hostname:', subdomain)
    }

    console.log('🔍 Middleware - URL:', request.url)

    // Ignorar subdomínios especiais
    if (['www', 'localhost', '127', '0', 'meusaas'].includes(subdomain)) {
        console.log('🔍 Middleware - Subdomain ignorado:', subdomain)
        return NextResponse.next()
    }

    // ========================================
    // INJETAR SUBDOMAIN NOS HEADERS
    // ========================================
    // Não vamos buscar a company aqui (Prisma não funciona no Edge Runtime)
    // Apenas injetamos o subdomain e deixamos a API buscar a company

    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-company-subdomain', subdomain)

    console.log('🔍 Middleware - Subdomain injetado:', subdomain)

    // ========================================
    // CRIAR NOVA REQUISIÇÃO COM HEADERS
    // ========================================
    const response = NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    })

    // ========================================
    // ADICIONAR HEADERS DE RESPOSTA
    // ========================================
    response.headers.set('x-company-subdomain', subdomain)

    console.log('🔍 Middleware - Response criada com sucesso')
    return response
}

// ========================================
// CONFIGURAÇÃO DO MIDDLEWARE
// ========================================
export const config = {
    matcher: [
        // Aplicar em todas as rotas exceto:
        '/((?!_next/static|_next/image|favicon.ico|company-not-found).*)',
    ],
}
