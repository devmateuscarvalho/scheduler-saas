'use client'
// ========================================
// LAYOUT PARA PÁGINAS DO SUBDOMÍNIO
// ========================================
// Este layout envolve todas as páginas específicas de uma company

import { CompanyProvider } from '@/contexts/CompanyContext'

export default function SubdomainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CompanyProvider>
      {children}
    </CompanyProvider>
  )
}
