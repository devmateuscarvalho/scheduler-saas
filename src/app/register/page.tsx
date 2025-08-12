// ========================================
// PÁGINA DE CADASTRO DE COMPANY
// ========================================
// Esta página permite criar uma nova company no sistema

'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// ========================================
// SCHEMA DE VALIDAÇÃO
// ========================================
const registerSchema = z.object({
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

type RegisterFormData = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  })

  // ========================================
  // FUNÇÃO DE SUBMISSÃO
  // ========================================
  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsLoading(true)
      setMessage(null)

      const response = await fetch('/api/company/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setMessage({
          type: 'success',
          text: `Company criada com sucesso! Acesse: ${result.company.subdomain}.localhost:3000`
        })
        reset()
      } else {
        setMessage({
          type: 'error',
          text: result.error || 'Erro ao criar company'
        })
      }
    } catch {
      setMessage({
        type: 'error',
        text: 'Erro de conexão. Tente novamente.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* ========================================
             HEADER
             ======================================== */}
        <div className="text-center">
          <Link href="/" className="text-3xl font-bold text-blue-600 hover:text-blue-700">
            MeuSaaS
          </Link>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Criar sua conta
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Comece sua jornada SaaS em minutos
          </p>
        </div>

        {/* ========================================
             FORMULÁRIO
             ======================================== */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
            {/* ========================================
                 DADOS DA EMPRESA
                 ======================================== */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Dados da Empresa
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">
                    Nome da Empresa *
                  </label>
                  <input
                    {...register('companyName')}
                    type="text"
                    id="companyName"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Ex: Minha Empresa LTDA"
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-sm text-red-600">{errors.companyName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="subdomain" className="block text-sm font-medium text-gray-700">
                    Subdomínio *
                  </label>
                  <div className="mt-1 flex rounded-md shadow-sm">
                    <input
                      {...register('subdomain')}
                      type="text"
                      id="subdomain"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="minhaempresa"
                    />
                    <span className="inline-flex items-center px-3 py-2 border border-l-0 border-gray-300 rounded-r-md bg-gray-50 text-gray-500 text-sm">
                      .localhost:3000
                    </span>
                  </div>
                  {errors.subdomain && (
                    <p className="mt-1 text-sm text-red-600">{errors.subdomain.message}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    Apenas letras minúsculas, números e hífens
                  </p>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                    Descrição (opcional)
                  </label>
                  <textarea
                    {...register('description')}
                    id="description"
                    rows={3}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Descreva brevemente sua empresa..."
                  />
                </div>
              </div>
            </div>

            {/* ========================================
                 DADOS DO ADMINISTRADOR
                 ======================================== */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Dados do Administrador
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="adminName" className="block text-sm font-medium text-gray-700">
                    Nome Completo *
                  </label>
                  <input
                    {...register('adminName')}
                    type="text"
                    id="adminName"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Seu nome completo"
                  />
                  {errors.adminName && (
                    <p className="mt-1 text-sm text-red-600">{errors.adminName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="adminEmail" className="block text-sm font-medium text-gray-700">
                    E-mail *
                  </label>
                  <input
                    {...register('adminEmail')}
                    type="email"
                    id="adminEmail"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="seu@email.com"
                  />
                  {errors.adminEmail && (
                    <p className="mt-1 text-sm text-red-600">{errors.adminEmail.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="adminPassword" className="block text-sm font-medium text-gray-700">
                    Senha *
                  </label>
                  <input
                    {...register('adminPassword')}
                    type="password"
                    id="adminPassword"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Mínimo 6 caracteres"
                  />
                  {errors.adminPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.adminPassword.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================
                 MENSAGENS
                 ======================================== */}
            {message && (
              <div className={`p-4 rounded-md ${message.type === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                {message.text}
              </div>
            )}

            {/* ========================================
                 BOTÃO DE SUBMISSÃO
                 ======================================== */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Criando conta...' : 'Criar Conta'}
            </button>
          </div>

          {/* ========================================
               LINKS ADICIONAIS
               ======================================== */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Já tem uma conta?{' '}
              <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
                Faça login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
