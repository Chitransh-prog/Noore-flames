import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  transpilePackages: ['three'],
  experimental: { optimizePackageImports: ['lucide-react', 'framer-motion'] },
}

export default nextConfig
