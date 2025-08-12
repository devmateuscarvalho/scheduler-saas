// ========================================
// API ROUTE: AUTENTICAÇÃO DE LOGIN
// ========================================
// Esta rota permite fazer login no sistema

import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const prisma = new PrismaClient()

// ========================================
// SCHEMA DE VALIDAÇÃO
// ========================================
const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha é obrigatória')
})

export async function POST(request: NextRequest) {
  try {
    // ========================================
    // VALIDAR DADOS DA REQUISIÇÃO
    // ========================================
    const body = await request.json()
    const validatedData = loginSchema.parse(body)

    // ========================================
    // BUSCAR USUÁRIO PELO E-MAIL
    // ========================================
    const user = await prisma.user.findUnique({
      where: { email: validatedData.email },
      include: {
        company: {
          select: {
            id: true,
            name: true,
            subdomain: true,
            logo: true,
            primaryColor: true
          }
        }
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'E-mail ou senha inválidos' },
        { status: 401 }
      )
    }

    // ========================================
    // VERIFICAR SENHA
    // ========================================
    const isPasswordValid = await bcrypt.compare(validatedData.password, user.password)

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'E-mail ou senha inválidos' },
        { status: 401 }
      )
    }

    // ========================================
    // CRIAR SESSÃO (simples por enquanto)
    // ========================================
    // TODO: Implementar JWT ou NextAuth para sessões reais
    const sessionData = {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      companyId: user.companyId,
      company: user.company
    }

    // ========================================
    // RETORNAR SUCESSO
    // ========================================
    return NextResponse.json({
      success: true,
      message: 'Login realizado com sucesso!',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      company: user.company,
      redirectUrl: `/${user.company.subdomain}/dashboard`
    }, { status: 200 })

  } catch (error) {
    console.error('Erro no login:', error)

    // ========================================
    // TRATAR ERROS DE VALIDAÇÃO
    // ========================================
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.issues },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
