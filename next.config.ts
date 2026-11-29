import type { NextConfig } from 'next'

const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  // Deploy under https://tools.taurusxin.com/hat/
  basePath: '/hat',
  // Static HTML export in production for Nginx/Apache/CDN hosting with full pre-rendered SEO per locale
  ...(isProd ? { output: 'export' } : {}),
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  // In development, proxy external CDN assets to avoid CORS tainting on HTML5 Canvas
  ...(!isProd
    ? {
        async rewrites() {
          return [
            {
              source: '/proxy/tools/:path*',
              destination: 'https://tools.taurusxin.com/:path*',
            },
            {
              source: '/proxy/assets/:path*',
              destination: 'https://assets.taurusxin.com/:path*',
            },
          ]
        },
      }
    : {}),
}

export default nextConfig
