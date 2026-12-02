import type { NextConfig } from 'next'

const isStaticExport = process.env.STATIC_EXPORT === 'true'
const isDev = process.env.NODE_ENV === 'development'

// Default to '/hat' for https://tools.taurusxin.com/hat/
// Set NEXT_PUBLIC_BASE_PATH="" in Vercel if deploying at a standalone domain root (/)
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/hat'
const basePath = rawBasePath === '/' ? '' : rawBasePath.replace(/\/+$/, '')

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  // Only enable static HTML export when explicitly requested (e.g. `pnpm run build:static` for Nginx/Apache).
  // On Vercel, native Next.js mode serves `basePath` assets properly while still statically pre-rendering all routes (SSG).
  ...(isStaticExport ? { output: 'export' } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Redirect root `/` to `/hat` when deployed natively with a non-empty basePath (e.g. Vercel preview/default domain)
  ...(!isStaticExport && basePath
    ? {
        async redirects() {
          return [
            {
              source: '/',
              destination: `${basePath}/`,
              basePath: false,
              permanent: false,
            },
          ]
        },
      }
    : {}),
  // In development, proxy external CDN assets & local Go counter API
  ...(isDev
    ? {
        async rewrites() {
          return [
            {
              source: '/api/v1/hat/:path*',
              destination: 'http://127.0.0.1:8080/api/v1/hat/:path*',
              basePath: false,
            },
            {
              source: '/proxy/cdn/:path*',
              destination: 'https://cdn.taurusxin.com/:path*',
            },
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
