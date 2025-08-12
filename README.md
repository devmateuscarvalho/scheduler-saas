# 🚀 MeuSaaS - Plataforma Multi-Tenant

Uma plataforma SaaS moderna e completa para criar e gerenciar negócios multi-tenant com subdomínios personalizados.

## ✨ Funcionalidades

- **Multi-Tenancy**: Cada cliente tem seu próprio subdomínio personalizado
- **Dashboard Completo**: Estatísticas, clientes, assinaturas e agendamentos
- **Gestão de Clientes**: CRUD completo de clientes com assinaturas
- **Sistema de Planos**: Planos recorrentes e avulsos
- **Agendamentos**: Configuração de horários e agendamentos
- **Personalização**: Cores, logos e configurações por empresa
- **Autenticação**: Sistema de login seguro com bcrypt
- **Responsivo**: Interface adaptável para todos os dispositivos

## 🛠️ Tecnologias

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL com Prisma ORM
- **Autenticação**: bcryptjs para hash de senhas
- **Validação**: Zod para schemas
- **Forms**: React Hook Form
- **Deploy**: Docker ready

## 🚀 Como Usar

### Pré-requisitos

- Node.js 18+ 
- PostgreSQL
- Docker (opcional)

### 1. Clone o repositório

```bash
git clone <seu-repositorio>
cd projetonext
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp env.example .env.local
```

Edite o arquivo `.env.local`:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/meusaas"
NEXTAUTH_SECRET="sua-chave-secreta-aqui"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Configure o banco de dados

```bash
# Gerar cliente Prisma
npm run db:generate

# Criar tabelas no banco
npm run db:push

# Executar seed com dados de exemplo
npm run db:seed
```

### 5. Execute o projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 🔑 Conta de Demonstração

Após executar o seed, você pode usar:

- **E-mail**: admin@demo.com
- **Senha**: admin123
- **Subdomínio**: demo.localhost:3000

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── api/               # API Routes
│   │   ├── auth/          # Autenticação
│   │   └── company/       # Gestão de empresas
│   ├── [subdomain]/       # Páginas específicas do subdomínio
│   │   ├── dashboard/     # Dashboard principal
│   │   ├── customers/     # Gestão de clientes
│   │   └── settings/      # Configurações da empresa
│   ├── login/             # Página de login
│   ├── register/          # Página de registro
│   └── company-not-found/ # Página de empresa não encontrada
├── contexts/               # Contextos React
│   └── CompanyContext.tsx # Contexto da empresa atual
└── middleware.ts           # Middleware para multi-tenancy
```

## 🌐 Como Funciona o Multi-Tenancy

1. **Registro**: Usuário cria uma empresa com subdomínio único
2. **Subdomínio**: Cada empresa acessa via `subdominio.localhost:3000`
3. **Middleware**: Detecta o subdomínio e injeta contexto da empresa
4. **Isolamento**: Dados são separados por empresa automaticamente

## 📊 Banco de Dados

O projeto usa Prisma com PostgreSQL e inclui:

- **Company**: Empresas com subdomínios únicos
- **User**: Usuários (admin/clientes) por empresa
- **Customer**: Clientes finais da empresa
- **Plan**: Planos de assinatura
- **Subscription**: Assinaturas dos clientes
- **Schedule**: Horários disponíveis para agendamento

## 🐳 Docker

Para usar com Docker:

```bash
# Subir banco PostgreSQL
npm run docker:up

# Executar seed
npm run db:seed

# Parar containers
npm run docker:down
```

## 📝 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento
npm run build        # Build de produção
npm run start        # Servidor de produção
npm run lint         # Linting
npm run db:generate  # Gerar cliente Prisma
npm run db:push      # Sincronizar banco
npm run db:seed      # Popular com dados de exemplo
npm run db:studio    # Abrir Prisma Studio
```

## 🔒 Segurança

- Senhas hasheadas com bcrypt
- Validação de dados com Zod
- Middleware para isolamento de dados
- Headers de segurança automáticos

## 🚧 Próximos Passos

- [ ] Sistema de agendamentos completo
- [ ] Integração com gateway de pagamento
- [ ] Notificações por e-mail
- [ ] Relatórios e analytics
- [ ] API pública para integrações
- [ ] Sistema de permissões avançado

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

- **Issues**: Use o GitHub Issues
- **Documentação**: Leia este README
- **Comunidade**: Entre em contato via issues

---

**Desenvolvido com ❤️ para facilitar a criação de plataformas SaaS multi-tenant**
