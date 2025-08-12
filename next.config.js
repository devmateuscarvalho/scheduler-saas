/** @type {import('next').NextConfig} */
const nextConfig = {
  // ========================================
  // CONFIGURAÇÕES PARA DOCKER
  // ========================================
  output: 'standalone',
  
  // ========================================
  // CONFIGURAÇÕES DE IMAGENS
  // ========================================
  images: {
    domains: [
      'via.placeholder.com',
      'localhost',
      '127.0.0.1'
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // ========================================
  // CONFIGURAÇÕES DE EXPERIMENTAL
  // ========================================
  experimental: {
    // Configurações experimentais podem ser adicionadas aqui
  },

  // ========================================
  // CONFIGURAÇÕES DE HEADERS
  // ========================================
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },

  // ========================================
  // CONFIGURAÇÕES DE REDIRECT
  // ========================================
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
