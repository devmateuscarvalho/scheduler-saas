// ========================================
// API ROUTE: CADASTRO DE COMPANY
// ========================================
// Esta rota permite criar uma nova company no sistema

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const prisma = new PrismaClient()

// ========================================
// SCHEMA DE VALIDAÇÃO
// ========================================
const registerCompanySchema = z.object({
  companyName: z.string().min(2, 'Nome da empresa deve ter pelo menos 2 caracteres'),
  adminName: z.string().min(2, 'Nome do administrador deve ter pelo menos 2 caracteres'),
  adminEmail: z.string().email('E-mail inválido'),
  adminPassword: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  subdomain: z.string()
    .min(3, 'Subdomínio deve ter pelo menos 3 caracteres')
    .max(20, 'Subdomínio deve ter no máximo 20 caracteres')
    .regex(/^[a-z0-9-]+$/, 'Subdomínio deve conter apenas letras minúsculas, números e hífens'),
  description: z.string().optional()
})

export async function POST(request: NextRequest) {
  try {
    // ========================================
    // VALIDAR DADOS DA REQUISIÇÃO
    // ========================================
    const body = await request.json()
    const validatedData = registerCompanySchema.parse(body)

    // ========================================
    // VERIFICAR SE O SUBDOMÍNIO JÁ EXISTE
    // ========================================
    const existingCompany = await prisma.company.findUnique({
      where: { subdomain: validatedData.subdomain }
    })

    if (existingCompany) {
      return NextResponse.json(
        { error: 'Este subdomínio já está em uso' },
        { status: 400 }
      )
    }

    // ========================================
    // VERIFICAR SE O E-MAIL JÁ EXISTE
    // ========================================
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.adminEmail }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Este e-mail já está em uso' },
        { status: 400 }
      )
    }

    // ========================================
    // CRIAR COMPANY
    // ========================================
    const company = await prisma.company.create({
      data: {
        name: validatedData.companyName,
        subdomain: validatedData.subdomain,
        description: validatedData.description,
        primaryColor: '#3B82F6', // Cor padrão
        logo: `https://via.placeholder.com/150x50/3B82F6/FFFFFF?text=${encodeURIComponent(validatedData.companyName)}`
      }
    })

    // ========================================
    // CRIAR USUÁRIO ADMIN
    // ========================================
    const hashedPassword = await bcrypt.hash(validatedData.adminPassword, 12)

    const adminUser = await prisma.user.create({
      data: {
        name: validatedData.adminName,
        email: validatedData.adminEmail,
        password: hashedPassword,
        role: 'ADMIN',
        companyId: company.id
      }
    })

    // ========================================
    // CRIAR PLANOS PADRÃO
    // ========================================
    const defaultPlans = [
      {
        name: 'Plano Básico',
        description: 'Plano básico com funcionalidades essenciais',
        price: 29.90,
        recurrence: 'MONTHLY' as const
      },
      {
        name: 'Plano Premium',
        description: 'Plano premium com todas as funcionalidades',
        price: 59.90,
        recurrence: 'MONTHLY' as const
      },
      {
        name: 'Consulta Avulsa',
        description: 'Consulta única sem assinatura',
        price: 89.90,
        recurrence: 'ONE_TIME' as const
      }
    ]

    await Promise.all(
      defaultPlans.map(plan =>
        prisma.plan.create({
          data: {
            ...plan,
            companyId: company.id
          }
        })
      )
    )

    // ========================================
    // CRIAR HORÁRIOS PADRÃO
    // ========================================
    const defaultSchedules = [
      { dayOfWeek: 1, startTime: '09:00', endTime: '17:00' }, // Segunda
      { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' }, // Terça
      { dayOfWeek: 3, startTime: '09:00', endTime: '17:00' }, // Quarta
      { dayOfWeek: 4, startTime: '09:00', endTime: '17:00' }, // Quinta
      { dayOfWeek: 5, startTime: '09:00', endTime: '17:00' }  // Sexta
    ]

    await Promise.all(
      defaultSchedules.map(schedule =>
        prisma.schedule.create({
          data: {
            ...schedule,
            companyId: company.id
          }
        })
      )
    )

    // ========================================
    // RETORNAR SUCESSO
    // ========================================
    return NextResponse.json({
      success: true,
      message: 'Company criada com sucesso!',
      company: {
        id: company.id,
        name: company.name,
        subdomain: company.subdomain
      },
      adminUser: {
        id: adminUser.id,
        name: adminUser.name,
        email: adminUser.email
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Erro no cadastro de company:', error)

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
