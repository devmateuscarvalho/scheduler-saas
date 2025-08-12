// ========================================
// CONTEXTO DA COMPANY PARA MULTI-TENANCY
// ========================================
// Este contexto fornece os dados da company atual para toda a aplicação

'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

// ========================================
// TIPOS DA COMPANY
// ========================================
export interface Company {
  id: string
  name: string
  logo?: string
  primaryColor: string
  description?: string
  subdomain: string
}

// ========================================
// CONTEXTO
// ========================================
interface CompanyContextType {
  company: Company | null
  loading: boolean
  error: string | null
  refreshCompany: () => Promise<void>
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined)

// ========================================
// PROVIDER
// ========================================
export function CompanyProvider({ children }: { children: React.ReactNode }) {
  const [company, setCompany] = useState<Company | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // ========================================
  // FUNÇÃO PARA BUSCAR DADOS DA COMPANY
  // ========================================
  const fetchCompany = async () => {
    try {
      setLoading(true)
      setError(null)

      // Buscar dados da company via API
      const response = await fetch('/api/company/current')
      
      if (!response.ok) {
        throw new Error('Erro ao buscar dados da empresa')
      }

      const companyData = await response.json()
      setCompany(companyData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
      console.error('Erro ao buscar company:', err)
    } finally {
      setLoading(false)
    }
  }

  // ========================================
  // FUNÇÃO PARA ATUALIZAR COMPANY
  // ========================================
  const refreshCompany = async () => {
    await fetchCompany()
  }

  // ========================================
  // EFEITO INICIAL
  // ========================================
  useEffect(() => {
    fetchCompany()
  }, [])

  // ========================================
  // VALOR DO CONTEXTO
  // ========================================
  const value: CompanyContextType = {
    company,
    loading,
    error,
    refreshCompany
  }

  return (
    <CompanyContext.Provider value={value}>
      {children}
    </CompanyContext.Provider>
  )
}

// ========================================
// HOOK PERSONALIZADO
// ========================================
export function useCompany() {
  const context = useContext(CompanyContext)
  
  if (context === undefined) {
    throw new Error('useCompany deve ser usado dentro de um CompanyProvider')
  }
  
  return context
}
