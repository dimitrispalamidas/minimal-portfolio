/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      {
        source: '/:path*.(png|jpg|jpeg|webp|avif|svg|ico|pdf)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/files/Dimitris_Palamidas_Full_Stack_AI_Engineer.pdf',
        destination: '/files/dimitris-palamidas-full-stack-ai-engineer.pdf',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
