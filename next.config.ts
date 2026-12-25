import type { NextConfig } from 'next';

const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';

const csp = [
  "default-src 'self'",
  /* Next inlines its bootstrap data into static pages. The lab runs contracts in WebAssembly,
     and that word allows nothing else: JavaScript still can't use eval. */
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  `connect-src 'self' ${supabase}`.trim(),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  /* English pages are built under /en and shown at the root. Real files win over these rules.
     On Vercel, a link asks for `/course.rsc` or `/course.segments/...`, and for the home page
     `/index` stands in for `/`, so names with dots have to pass through too. */
  async rewrites() {
    return [
      { source: '/', destination: '/en' },
      { source: '/index:rest(\\..*)', destination: '/en:rest' },
      { source: '/:path((?!(?:en|tr|_next)(?:/|\\.|$)).*)', destination: '/en/:path' },
    ];
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default config;
