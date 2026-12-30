/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/estimate", destination: "/contact", permanent: false },
      // "Learn more" links in the 3D fireplace part descriptions (lib/fireplaceParts.ts) use this address
      { source: "/fireplace-service-repair", destination: "/fireplace-repair", permanent: true },
      // pages from the previous upperedgee.com site
      { source: "/thanks", destination: "/contact", permanent: true },
      { source: "/terms", destination: "/privacy", permanent: false },
      { source: "/accessibility", destination: "/privacy", permanent: false },
      { source: "/:page.html", destination: "/:page", permanent: true },
    ];
  },
};
// `npm run build:demo` produces a static preview (no API, forms run in demo mode).
const demoConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default process.env.DEMO_EXPORT ? demoConfig : nextConfig;
