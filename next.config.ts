import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

/** Origin of the optional form backend (NEXT_PUBLIC_FORM_ENDPOINT) so CSP lets the form post there — and nowhere else. */
const formOrigin = (() => {
  try {
    return process.env.NEXT_PUBLIC_FORM_ENDPOINT ? new URL(process.env.NEXT_PUBLIC_FORM_ENDPOINT).origin : "";
  } catch {
    return "";
  }
})();

/**
 * Content-Security-Policy. The page is statically prerendered, so per-request nonces aren't available;
 * 'unsafe-inline' is limited to script/style that Next.js and Motion inject inline. No eval, no third-party
 * origins, no framing, no plugins. (Dev needs eval + websockets for hot reload, so CSP is production-only.)
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${formOrigin ? ` ${formOrigin}` : ""}`,
  "manifest-src 'self'",
  "media-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // HSTS is only honoured over HTTPS; add `preload`/`includeSubDomains` once you're sure every subdomain serves HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
