import { PrismaAdapter } from '@auth/prisma-adapter'
import { PrismaClient } from '@prisma/client'
import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

const prisma = new PrismaClient()

const handler = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            // Verificar se o usuário está tentando acessar uma empresa específica
            const hostname = profile?.email ? new URL(profile.email).hostname : null

            if (account?.provider === 'google') {
                // Buscar ou criar usuário na empresa atual
                const companySubdomain = process.env.NEXT_PUBLIC_COMPANY_SUBDOMAIN || 'demo'

                try {
                    // Verificar se a empresa existe
                    const company = await prisma.company.findUnique({
                        where: { subdomain: companySubdomain }
                    })

                    if (!company) {
                        console.error('Empresa não encontrada:', companySubdomain)
                        return false
                    }

                    // Verificar se o usuário já existe nesta empresa
                    let existingUser = await prisma.user.findFirst({
                        where: {
                            email: user.email!,
                            companyId: company.id
                        }
                    })

                    if (!existingUser) {
                        // Criar novo usuário na empresa
                        existingUser = await prisma.user.create({
                            data: {
                                email: user.email!,
                                name: user.name!,
                                image: user.image,
                                companyId: company.id,
                                role: 'USER', // Por padrão, usuário comum
                                emailVerified: new Date()
                            }
                        })
                        console.log('Novo usuário criado na empresa:', existingUser.id)
                    }

                    // Atualizar informações do usuário
                    await prisma.user.update({
                        where: { id: existingUser.id },
                        data: {
                            name: user.name,
                            image: user.image,
                            emailVerified: new Date()
                        }
                    })

                    return true
                } catch (error) {
                    console.error('Erro ao processar login:', error)
                    return false
                }
            }

            return true
        },

        async session({ session, token }) {
            if (session.user?.email) {
                // Buscar informações do usuário na empresa atual
                const companySubdomain = process.env.NEXT_PUBLIC_COMPANY_SUBDOMAIN || 'demo'

                try {
                    const company = await prisma.company.findUnique({
                        where: { subdomain: companySubdomain }
                    })

                    if (company) {
                        const user = await prisma.user.findFirst({
                            where: {
                                email: session.user.email,
                                companyId: company.id
                            },
                            include: {
                                company: {
                                    select: {
                                        id: true,
                                        name: true,
                                        subdomain: true,
                                        logo: true,
                                        primaryColor: true
                                    }
                                }
                            }
                        })

                        if (user) {
                            session.user.id = user.id
                            session.user.role = user.role
                            session.company = user.company
                        }
                    }
                } catch (error) {
                    console.error('Erro ao buscar dados da sessão:', error)
                }
            }

            return session
        },

        async jwt({ token, user, account }) {
            if (account?.provider === 'google') {
                token.provider = account.provider
            }

            if (user) {
                token.id = user.id
                token.role = user.role
            }

            return token
        }
    },
    pages: {
        signIn: '/auth/signin',
        error: '/auth/error',
    },
    session: {
        strategy: 'jwt',
    },
    secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }

