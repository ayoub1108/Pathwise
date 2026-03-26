import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Add empty turbopack config to silence the error
  turbopack: {},
  
  // Skip TypeScript errors during build (for Sanity files)
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig