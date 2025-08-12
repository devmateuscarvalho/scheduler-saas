// ========================================
// PÁGINA DE CONFIGURAÇÕES DA EMPRESA
// ========================================
// Esta página permite personalizar as configurações da empresa

'use client'

import { useCompany } from '@/contexts/CompanyContext'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// ========================================
// TIPOS
// ========================================
interface CompanySettings {
    name: string
    description: string
    primaryColor: string
    logo: string
}

export default function SettingsPage() {
    const { company, loading, error } = useCompany()
    const [settings, setSettings] = useState<CompanySettings | null>(null)
    const [isEditing, setIsEditing] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    // ========================================
    // INICIALIZAR CONFIGURAÇÕES
    // ========================================
    useEffect(() => {
        if (company) {
            setSettings({
                name: company.name,
                description: company.description || '',
                primaryColor: company.primaryColor,
                logo: company.logo || ''
            })
        }
    }, [company])

    // ========================================
    // SALVAR CONFIGURAÇÕES
    // ========================================
    const handleSave = async () => {
        if (!settings) return

        try {
            setIsSaving(true)
            setMessage(null)

            // TODO: Implementar API para salvar configurações
            await new Promise(resolve => setTimeout(resolve, 1000))

            setMessage({
                type: 'success',
                text: 'Configurações salvas com sucesso!'
            })
            setIsEditing(false)
        } catch (error) {
            setMessage({
                type: 'error',
                text: 'Erro ao salvar configurações'
            })
        } finally {
            setIsSaving(false)
        }
    }

    // ========================================
    // CANCELAR EDIÇÃO
    // ========================================
    const handleCancel = () => {
        if (company) {
            setSettings({
                name: company.name,
                description: company.description || '',
                primaryColor: company.primaryColor,
                logo: company.logo || ''
            })
        }
        setIsEditing(false)
        setMessage(null)
    }

    // ========================================
    // RENDERIZAÇÃO DE CARREGAMENTO
    // ========================================
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Carregando configurações...</p>
                </div>
            </div>
        )
    }

    // ========================================
    // RENDERIZAÇÃO DE ERRO
    // ========================================
    if (error || !company) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-600 text-6xl mb-4">⚠️</div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Erro ao carregar configurações</h1>
                    <p className="text-gray-600 mb-4">{error || 'Empresa não encontrada'}</p>
                    <Link
                        href={`/${company?.subdomain}/dashboard`}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Voltar ao Dashboard
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* ========================================
           HEADER
           ======================================== */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div className="flex items-center space-x-4">
                            <Link
                                href={`/${company.subdomain}/dashboard`}
                                className="text-gray-600 hover:text-gray-900"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
                                <p className="text-sm text-gray-600">
                                    Personalize sua empresa
                                </p>
                            </div>
                        </div>

                        <div className="flex space-x-3">
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={handleCancel}
                                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        disabled={isSaving}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                                    >
                                        {isSaving ? 'Salvando...' : 'Salvar'}
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Editar
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* ========================================
           CONTEÚDO PRINCIPAL
           ======================================== */}
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* ========================================
             MENSAGENS
             ======================================== */}
                {message && (
                    <div className={`mb-6 p-4 rounded-md ${message.type === 'success'
                        ? 'bg-green-50 text-green-800 border border-green-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                        }`}>
                        {message.text}
                    </div>
                )}

                {/* ========================================
             CONFIGURAÇÕES GERAIS
             ======================================== */}
                <div className="bg-white rounded-lg shadow mb-8">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Informações Gerais</h2>
                    </div>
                    <div className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nome da Empresa
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={settings?.name || ''}
                                    onChange={(e) => setSettings(prev => prev ? { ...prev, name: e.target.value } : null)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            ) : (
                                <p className="text-gray-900">{company.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Descrição
                            </label>
                            {isEditing ? (
                                <textarea
                                    value={settings?.description || ''}
                                    onChange={(e) => setSettings(prev => prev ? { ...prev, description: e.target.value } : null)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            ) : (
                                <p className="text-gray-900">{company.description || 'Nenhuma descrição definida'}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Subdomínio
                            </label>
                            <p className="text-gray-900 font-mono bg-gray-100 px-3 py-2 rounded">
                                {company.subdomain}.localhost:3000
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                O subdomínio não pode ser alterado após a criação
                            </p>
                        </div>
                    </div>
                </div>

                {/* ========================================
             PERSONALIZAÇÃO VISUAL
             ======================================== */}
                <div className="bg-white rounded-lg shadow mb-8">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Personalização Visual</h2>
                    </div>
                    <div className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Cor Principal
                            </label>
                            {isEditing ? (
                                <div className="flex items-center space-x-4">
                                    <input
                                        type="color"
                                        value={settings?.primaryColor || '#3B82F6'}
                                        onChange={(e) => setSettings(prev => prev ? { ...prev, primaryColor: e.target.value } : null)}
                                        className="w-16 h-10 border border-gray-300 rounded cursor-pointer"
                                    />
                                    <input
                                        type="text"
                                        value={settings?.primaryColor || '#3B82F6'}
                                        onChange={(e) => setSettings(prev => prev ? { ...prev, primaryColor: e.target.value } : null)}
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono"
                                    />
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <div
                                        className="w-16 h-10 rounded border border-gray-300"
                                        style={{ backgroundColor: company.primaryColor }}
                                    ></div>
                                    <span className="font-mono text-gray-900">{company.primaryColor}</span>
                                </div>
                            )}
                            <p className="text-sm text-gray-500 mt-1">
                                Esta cor será usada em botões, links e elementos de destaque
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Logo da Empresa
                            </label>
                            {isEditing ? (
                                <div className="space-y-4">
                                    <input
                                        type="url"
                                        placeholder="https://exemplo.com/logo.png"
                                        value={settings?.logo || ''}
                                        onChange={(e) => setSettings(prev => prev ? { ...prev, logo: e.target.value } : null)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    <div className="text-sm text-gray-500">
                                        <p>• URL da imagem (PNG, JPG ou SVG)</p>
                                        <p>• Recomendado: 200x80 pixels</p>
                                        <p>• Máximo: 2MB</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                                       {company.logo ? (
                     <img 
                       src={company.logo} 
                       alt={`Logo ${company.name}`}
                       className="max-h-20 w-auto border border-gray-200 rounded"
                     />
                   ) : (
                                        <div className="w-32 h-20 bg-gray-100 border-2 border-dashed border-gray-300 rounded flex items-center justify-center">
                                            <span className="text-gray-500 text-sm">Sem logo</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* ========================================
             CONFIGURAÇÕES AVANÇADAS
             ======================================== */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Configurações Avançadas</h2>
                    </div>
                    <div className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Fuso Horário
                            </label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                disabled={!isEditing}
                            >
                                <option value="America/Sao_Paulo">America/Sao_Paulo (UTC-3)</option>
                                <option value="America/Manaus">America/Manaus (UTC-4)</option>
                                <option value="America/Belem">America/Belem (UTC-3)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Idioma
                            </label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                disabled={!isEditing}
                            >
                                <option value="pt-BR">Português (Brasil)</option>
                                <option value="en-US">English (US)</option>
                                <option value="es-ES">Español</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Moeda
                            </label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                disabled={!isEditing}
                            >
                                <option value="BRL">Real Brasileiro (R$)</option>
                                <option value="USD">Dólar Americano ($)</option>
                                <option value="EUR">Euro (€)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* ========================================
             INFORMAÇÕES ADICIONAIS
             ======================================== */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    <p>
                        Precisa de ajuda com as configurações?{' '}
                        <a href="#" className="text-blue-600 hover:text-blue-500">
                            Entre em contato com nosso suporte
                        </a>
                    </p>
                </div>
            </main>
        </div>
    )
}
