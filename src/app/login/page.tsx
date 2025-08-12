'use client'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

interface Company {
    id: string
    name: string
    logo?: string
    primaryColor: string
    subdomain: string
}

export default function CompanyLoginPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [company, setCompany] = useState<Company | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        // Carregar dados da empresa via API
        const fetchCompany = async () => {
            try {
                const response = await fetch(`/api/company/current`)
                if (response.ok) {
                    const companyData = await response.json()
                    setCompany(companyData)
                } else {
                    setError('Empresa não encontrada')
                }
            } catch (err) {
                setError('Erro ao carregar empresa')
            } finally {
                setLoading(false)
            }
        }

        fetchCompany()
    }, [])

    useEffect(() => {
        // Se já estiver logado, redirecionar para o dashboard
        if (session && company) {
            router.push(`/dashboard`)
        }
    }, [session, company, router])

    const handleGoogleLogin = () => {
        if (company) {
            signIn('google', { callbackUrl: `/dashboard` })
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Carregando empresa...</p>
                </div>
            </div>
        )
    }

    if (error || !company) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Empresa não encontrada</h1>
                    <p className="text-gray-600 mb-6">A empresa que você está tentando acessar não existe.</p>
                    <a href="/" className="text-blue-600 hover:text-blue-800">
                        Voltar para a página inicial
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    {company.logo ? (
                        <img
                            className="h-16 w-auto"
                            src={company.logo}
                            alt={`Logo ${company.name}`}
                        />
                    ) : (
                        <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-2xl font-bold text-blue-600">
                                {company.name.charAt(0)}
                            </span>
                        </div>
                    )}
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Entrar na {company.name}
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Acesse sua conta para continuar
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <div className="space-y-6">
                        <div>
                            <button
                                onClick={handleGoogleLogin}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                            >
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                                    <path
                                        fill="currentColor"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                                Continuar com Google
                            </button>
                        </div>

                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                Não tem uma conta?{' '}
                                <button
                                    onClick={handleGoogleLogin}
                                    className="font-medium text-blue-600 hover:text-blue-500"
                                >
                                    Criar conta com Google
                                </button>
                            </p>
                        </div>

                        <div className="text-center">
                            <p className="text-xs text-gray-500">
                                Ao continuar, você concorda com nossos{' '}
                                <a href="#" className="text-blue-600 hover:text-blue-500">
                                    Termos de Serviço
                                </a>{' '}
                                e{' '}
                                <a href="#" className="text-blue-600 hover:text-blue-500">
                                    Política de Privacidade
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
