import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: "export", // Kommentera bort för Vercel (stödjer API routes)
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  // Konfiguration för domän
  trailingSlash: true,
  // assetPrefix: process.env.NODE_ENV === 'production' ? 'https://kodco.se' : '',
  // basePath: process.env.NODE_ENV === 'production' ? '' : '',
  
  // Säkerhetsheaders
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'none';"
          }
        ]
      }
    ]
  }
};

module.exports = nextConfig;
