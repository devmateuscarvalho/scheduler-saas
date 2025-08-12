// ========================================
// PÁGINA DE COMPANY NÃO ENCONTRADA
// ========================================
// Esta página é exibida quando o subdomínio não corresponde a uma company válida

import Link from 'next/link'

export default function CompanyNotFoundPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full text-center">
                {/* ========================================
             ÍCONE DE ERRO
             ======================================== */}
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                    <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                </div>

                {/* ========================================
             TÍTULO E DESCRIÇÃO
             ======================================== */}
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Empresa não encontrada
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                    O subdomínio que você está tentando acessar não existe ou não está ativo.
                </p>

                {/* ========================================
             SUGESTÕES
             ======================================== */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        O que você pode fazer:
                    </h2>
                    <ul className="text-left text-gray-600 space-y-2">
                        <li className="flex items-start">
                            <span className="text-green-500 mr-2">✓</span>
                            Verificar se o endereço está correto
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-500 mr-2">✓</span>
                            Entrar em contato com a empresa
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-500 mr-2">✓</span>
                            Voltar para a página principal
                        </li>
                    </ul>
                </div>

                {/* ========================================
             BOTÕES DE AÇÃO
             ======================================== */}
                <div className="space-y-4">
                    <Link
                        href="/"
                        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block"
                    >
                        Voltar ao Início
                    </Link>

                    <Link
                        href="/register"
                        className="w-full border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-block"
                    >
                        Criar Minha Empresa
                    </Link>
                </div>

                {/* ========================================
             INFORMAÇÕES ADICIONAIS
             ======================================== */}
                <div className="mt-8 text-sm text-gray-500">
                    <p>
                        Se você acredita que isso é um erro, entre em contato conosco em{' '}
                        <a href="mailto:suporte@meusaas.com" className="text-blue-600 hover:text-blue-500">
                            suporte@meusaas.com
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}
