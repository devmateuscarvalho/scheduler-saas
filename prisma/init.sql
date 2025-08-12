-- ========================================
-- SCRIPT DE INICIALIZAÇÃO DO POSTGRESQL
-- ========================================
-- Este arquivo é executado automaticamente quando o container é criado

-- Criar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Verificar se o banco existe
SELECT 'Database saas_multitenant is ready!' as status;
