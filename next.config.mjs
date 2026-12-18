const articleRedirects = [

















];

/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'Content-Security-Policy', value: "default-src 'self'; script-src https://databull.stealthagents.us 'self' 'unsafe-inline' https://acrtracking.stealthagents.us; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src https://databull.stealthagents.us 'self' https://acrtracking.stealthagents.us; frame-src https://go.oncehub.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
];

const nextConfig = {
  output: 'standalone',
  outputFileTracingIncludes: {
    '/blog/[slug]': ['./publishing/2026-12-18/best-remote-chat-support-companies.md'],
  },
  images: { unoptimized: true, formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  async redirects() {
    return [...articleRedirects,
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.hirechatsupport.com' }],
        destination: 'https://hirechatsupport.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
