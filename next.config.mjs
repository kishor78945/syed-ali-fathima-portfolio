/** @type {import('next').NextConfig} */

// --- Security headers ---------------------------------------------------
// Conservative, non-breaking headers applied to every route. These do not
// affect layout, images, fonts, animations, or any visual behaviour.
const securityHeaders = [
  // NOTE: X-Frame-Options is intentionally NOT set. This is a public portfolio
  // and the 2D-Designs pages embed same-origin PDFs from /public in an <iframe>.
  // Any X-Frame-Options value (DENY blocks all framing; SAMEORIGIN can still be
  // blocked from disk-cached responses) risks the PDF viewer showing
  // "refused to connect", so the header is omitted entirely.
  // Stop browsers from MIME-sniffing a response away from its declared type.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Send origin (no path/query) when navigating cross-origin.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // This static portfolio needs none of these device APIs.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()"
  }
];

// --- OPTIONAL: Content-Security-Policy -----------------------------------
// Left disabled by default. This site renders heavy WebGL / Three.js scenes
// that use blob: workers and inline styles/scripts, so a CSP can only be
// trusted after testing the live build in a browser.
//
// To enable: uncomment the block below, append it to `securityHeaders`, then
// run `npm run build && npm run start` and click through the 3D scenes,
// videos, and the PDF viewer to confirm nothing is blocked (check the browser
// console for "Content-Security-Policy" violation messages).
//
// const contentSecurityPolicy = [
//   "default-src 'self'",
//   // Next.js injects inline bootstrap scripts; Three ecosystem may use eval.
//   "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
//   // Tailwind / framer-motion / inline style attributes.
//   "style-src 'self' 'unsafe-inline'",
//   // Local assets + data:/blob: canvases + the two remote image hosts.
//   "img-src 'self' data: blob: https://images.unsplash.com https://picsum.photos",
//   // Local mp4 videos (and blob: for any generated media).
//   "media-src 'self' blob:",
//   // next/font self-hosts the fonts under /_next.
//   "font-src 'self' data:",
//   // XHR/fetch for .glb / .exr models, plus remote image hosts.
//   "connect-src 'self' https://images.unsplash.com https://picsum.photos",
//   // DRACO / KTX2 loaders spin up blob: web workers.
//   "worker-src 'self' blob:",
//   // The in-page PDF viewer loads same-origin PDFs in an <iframe>.
//   "frame-src 'self'",
//   "base-uri 'self'",
//   "form-action 'self'",
//   "object-src 'none'"
//   // frame-ancestors is intentionally omitted so it can never block the
//   // same-origin PDF <iframe> viewer.
// ].join("; ");
//
// securityHeaders.push({
//   key: "Content-Security-Policy",
//   value: contentSecurityPolicy
// });

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" }
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders
      }
    ];
  }
};

export default nextConfig;
