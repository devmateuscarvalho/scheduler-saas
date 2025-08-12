// ========================================
// SCRIPT DE SEED PARA O BANCO DE DADOS
// ========================================
// Este script popula o banco com dados de exemplo para desenvolvimento

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')
  
  console.log('🧹 Limpando dados existentes...')
  await prisma.subscription.deleteMany()
  await prisma.customer.deleteMany()
  await prisma.schedule.deleteMany()
  await prisma.plan.deleteMany()
  await prisma.user.deleteMany()
  await prisma.company.deleteMany()

  console.log('🏢 Criando company de demonstração...')
  const demoCompany = await prisma.company.create({
    data: {
      name: 'Empresa Demo',
      description: 'Empresa de demonstração para testes',
      subdomain: 'demo',
      logo: 'https://via.placeholder.com/150x50/3B82F6/FFFFFF?text=Demo',
      primaryColor: '#3B82F6'
    }
  })

  console.log('👤 Criando usuário administrador...')
  const adminUser = await prisma.user.create({
    data: {
      name: 'Administrador Demo',
      email: 'admin@demo.com',
      role: 'ADMIN',
      companyId: demoCompany.id
    }
  })

  console.log('📋 Criando planos padrão...')
  const plans = await Promise.all([
    prisma.plan.create({
      data: {
        name: 'Básico',
        description: 'Plano básico com funcionalidades essenciais',
        price: 29.90,
        interval: 'monthly',
        features: ['Até 100 clientes', 'Suporte por email', 'Relatórios básicos'],
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.plan.create({
      data: {
        name: 'Profissional',
        description: 'Plano profissional com funcionalidades avançadas',
        price: 59.90,
        interval: 'monthly',
        features: ['Até 500 clientes', 'Suporte prioritário', 'Relatórios avançados', 'API access'],
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.plan.create({
      data: {
        name: 'Enterprise',
        description: 'Plano enterprise para grandes empresas',
        price: 99.90,
        interval: 'monthly',
        features: ['Clientes ilimitados', 'Suporte 24/7', 'Relatórios personalizados', 'API access', 'White label'],
        isActive: true,
        companyId: demoCompany.id
      }
    })
  ])

  console.log('🕐 Criando horários padrão...')
  const schedules = await Promise.all([
    prisma.schedule.create({
      data: {
        dayOfWeek: 1, // Segunda
        startTime: '09:00',
        endTime: '18:00',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.schedule.create({
      data: {
        dayOfWeek: 2, // Terça
        startTime: '09:00',
        endTime: '18:00',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.schedule.create({
      data: {
        dayOfWeek: 3, // Quarta
        startTime: '09:00',
        endTime: '18:00',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.schedule.create({
      data: {
        dayOfWeek: 4, // Quinta
        startTime: '09:00',
        endTime: '18:00',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.schedule.create({
      data: {
        dayOfWeek: 5, // Sexta
        startTime: '09:00',
        endTime: '18:00',
        isActive: true,
        companyId: demoCompany.id
      }
    })
  ])

  console.log('👥 Criando clientes de exemplo...')
  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        name: 'João Silva',
        email: 'joao@exemplo.com',
        phone: '(11) 99999-9999',
        address: 'Rua das Flores, 123 - São Paulo, SP',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.customer.create({
      data: {
        name: 'Maria Santos',
        email: 'maria@exemplo.com',
        phone: '(11) 88888-8888',
        address: 'Av. Paulista, 456 - São Paulo, SP',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.customer.create({
      data: {
        name: 'Pedro Oliveira',
        email: 'pedro@exemplo.com',
        phone: '(11) 77777-7777',
        address: 'Rua Augusta, 789 - São Paulo, SP',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.customer.create({
      data: {
        name: 'Ana Costa',
        email: 'ana@exemplo.com',
        phone: '(11) 66666-6666',
        address: 'Rua Oscar Freire, 321 - São Paulo, SP',
        isActive: true,
        companyId: demoCompany.id
      }
    }),
    prisma.customer.create({
      data: {
        name: 'Carlos Ferreira',
        email: 'carlos@exemplo.com',
        phone: '(11) 55555-5555',
        address: 'Av. Brigadeiro Faria Lima, 654 - São Paulo, SP',
        isActive: true,
        companyId: demoCompany.id
      }
    })
  ])

  console.log('💳 Criando assinaturas de exemplo...')
  const subscriptions = await Promise.all([
    prisma.subscription.create({
      data: {
        status: 'ACTIVE',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
        customerId: customers[0].id,
        planId: plans[0].id,
        companyId: demoCompany.id
      }
    }),
    prisma.subscription.create({
      data: {
        status: 'ACTIVE',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
        customerId: customers[1].id,
        planId: plans[1].id,
        companyId: demoCompany.id
      }
    }),
    prisma.subscription.create({
      data: {
        status: 'ACTIVE',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
        customerId: customers[2].id,
        planId: plans[0].id,
        companyId: demoCompany.id
      }
    }),
    prisma.subscription.create({
      data: {
        status: 'CANCELLED',
        startDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), // 60 dias atrás
        endDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 dias atrás
        customerId: customers[3].id,
        planId: plans[2].id,
        companyId: demoCompany.id
      }
    })
  ])

  console.log('✅ Seed concluído com sucesso!')
  console.log('📊 Resumo dos dados criados:')
  console.log(`   • 1 empresa: ${demoCompany.name}`)
  console.log(`   • ${schedules.length} horários`)
  console.log(`   • ${customers.length} clientes`)
  console.log(`   • ${subscriptions.length} assinaturas`)

  console.log('🔑 Credenciais de acesso:')
  console.log(`   • E-mail: ${adminUser.email}`)
  console.log(`   • Role: ${adminUser.role}`)
  console.log(`   • Subdomínio: ${demoCompany.subdomain}.localhost:3000`)

  console.log('🚀 Acesse: http://localhost:3000 para começar!')
}

main()
  .catch((e) => {
    console.error('❌ Erro durante o seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
