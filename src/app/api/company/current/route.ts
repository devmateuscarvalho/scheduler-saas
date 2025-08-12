// ========================================
// API ROUTE: COMPANY ATUAL
// ========================================
// Esta rota retorna os dados da company baseado no subdomínio da requisição

import { PrismaClient } from '@prisma/client'
import { NextRequest, NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
    try {
        console.log('🔍 API - Iniciando requisição GET')

        // ========================================
        // EXTRAIR SUBDOMAIN DOS HEADERS
        // ========================================
        const companySubdomain = request.headers.get('x-company-subdomain')

        console.log('🔍 API - Subdomain recebido:', companySubdomain)
        console.log('🔍 API - Todos os headers:', Object.fromEntries(request.headers.entries()))

        // ========================================
        // VALIDAR SE O SUBDOMAIN FOI DETECTADO
        // ========================================
        if (!companySubdomain) {
            console.log('❌ API - Subdomain não detectado')
            return NextResponse.json(
                { error: 'Subdomain não detectado' },
                { status: 400 }
            )
        }

        console.log('✅ API - Subdomain validado:', companySubdomain)
        console.log('🔍 API - Iniciando busca no banco de dados...')

        // ========================================
        // BUSCAR COMPANY PELO SUBDOMAIN
        // ========================================
        const company = await prisma.company.findUnique({
            where: { subdomain: companySubdomain },
            select: {
                id: true,
                name: true,
                logo: true,
                primaryColor: true,
                description: true,
                subdomain: true,
                createdAt: true,
                updatedAt: true
            }
        })

        console.log('🔍 API - Resultado da busca:', company)

        if (!company) {
            console.log('❌ API - Company não encontrada para subdomain:', companySubdomain)
            return NextResponse.json(
                { error: 'Company não encontrada' },
                { status: 404 }
            )
        }

        console.log('✅ API - Company encontrada:', company.name)

        // ========================================
        // RETORNAR DADOS DA COMPANY
        // ========================================
        console.log('🔍 API - Retornando dados da company')
        return NextResponse.json(company)

    } catch (error) {
        console.error('❌ Erro na API company/current:', error)
        console.error('❌ Stack trace:', error instanceof Error ? error.stack : 'No stack trace')

        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}
