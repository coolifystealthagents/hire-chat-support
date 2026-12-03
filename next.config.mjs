const articleRedirects = [
  {
    "source": "/blog/hirechatsupport-intake-request-triage",
    "destination": "/blog/hirechatsupport-intake-request-triage-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-evidence-capture-standard",
    "destination": "/blog/hirechatsupport-evidence-capture-standard-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-owner-handoff-map",
    "destination": "/blog/hirechatsupport-owner-handoff-map-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-queue-aging-review",
    "destination": "/blog/hirechatsupport-queue-aging-review-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-exception-escalation-path",
    "destination": "/blog/hirechatsupport-exception-escalation-path-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-access-permission-review",
    "destination": "/blog/hirechatsupport-access-permission-review-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-documentation-version-control",
    "destination": "/blog/hirechatsupport-documentation-version-control-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-vendor-coordination-ledger",
    "destination": "/blog/hirechatsupport-vendor-coordination-ledger-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-reporting-cadence-review",
    "destination": "/blog/hirechatsupport-reporting-cadence-review-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-client-onboarding-brief",
    "destination": "/blog/hirechatsupport-client-onboarding-brief-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-quality-sample-review",
    "destination": "/blog/hirechatsupport-quality-sample-review-2",
    "permanent": true
  },
  {
    "source": "/blog/hirechatsupport-closeout-audit",
    "destination": "/blog/hirechatsupport-closeout-audit-2",
    "permanent": true
  },
  {
    "source": "/research/hirechatsupport-intake-completeness-study",
    "destination": "/research/hirechatsupport-intake-completeness-study-2",
    "permanent": true
  },
  {
    "source": "/research/hirechatsupport-handoff-latency-study",
    "destination": "/research/hirechatsupport-handoff-latency-study-2",
    "permanent": true
  },
  {
    "source": "/research/hirechatsupport-exception-pattern-audit",
    "destination": "/research/hirechatsupport-exception-pattern-audit-2",
    "permanent": true
  },
  {
    "source": "/research/hirechatsupport-evidence-reliability-study",
    "destination": "/research/hirechatsupport-evidence-reliability-study-2",
    "permanent": true
  },
  {
    "source": "/research/hirechatsupport-access-recertification-study",
    "destination": "/research/hirechatsupport-access-recertification-study-2",
    "permanent": true
  }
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
