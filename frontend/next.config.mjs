// The AI services live under /services and the engagement models under /solutions.
// Older sitemaps, llms.txt and several published articles linked them under the other
// prefix, where they returned 404. These lists drive permanent redirects to the right URL.
const SERVICE_SLUGS = [
  "generative-ai",
  "ai-agents",
  "document-ai",
  "computer-vision",
  "nlp",
  "speech-ai",
  "chatbots",
  "predictive-ml",
  "recommendations",
  "mlops",
  "cloud-deployment",
  "on-premise",
  "hybrid-edge",
  "ai-strategy",
  "cloud-consulting",
];
const SOLUTION_SLUGS = ["talent", "team", "project", "international"];

// Remote images the optimizer may fetch: cover images in the site's own content bucket.
// Mirrors lib/content-images.ts; keep the two in step.
const contentImageHosts = new Set();
if (process.env.AWS_S3_BUCKET_NAME && process.env.AWS_REGION) {
  contentImageHosts.add(`${process.env.AWS_S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com`);
}
for (const host of (process.env.INSIGHTS_IMAGE_HOSTS ?? "").split(",")) {
  if (host.trim()) contentImageHosts.add(host.trim());
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,

  // Linting runs as its own step (npm run lint). Keeping it out of `next build` keeps the
  // build on the small deployment hosts short and within memory.
  eslint: { ignoreDuringBuilds: true },

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: Array.from(contentImageHosts).map((hostname) => ({
      protocol: "https",
      hostname,
      pathname: "/images/**",
    })),
  },

  async redirects() {
    return [
      // Canonical host: force the bare apex (non-www) to https://www, preserving the.
      // path. Second fallback behind Cloudflare's rule and the nginx redirect.
      {
        source: "/:path*",
        has: [{ type: "host", value: "techsarasolutions.com" }],
        destination: "https://www.techsarasolutions.com/:path*",
        permanent: true,
      },
      // Legacy /contact-us URL → the standalone contact page (permanent 308).
      { source: "/contact-us", destination: "/contact", permanent: true },
      // The separate culture page was folded into Careers; its content could not be verified.
      // Services and solutions requested under the wrong prefix (see the lists above).
      {
        source: `/solutions/:slug(${SERVICE_SLUGS.join("|")})`,
        destination: "/services/:slug",
        permanent: true,
      },
      {
        source: `/services/:slug(${SOLUTION_SLUGS.join("|")})`,
        destination: "/solutions/:slug",
        permanent: true,
      },
      // A topic link used in published articles that never had a page of its own.
      { source: "/solutions/data-ai", destination: "/services", permanent: true },
    ];
  },

  async headers() {
    const ONE_YEAR = "public, max-age=31536000, immutable";
    const ONE_WEEK = "public, max-age=604800, stale-while-revalidate=86400";
    const ONE_HOUR = "public, max-age=3600, stale-while-revalidate=86400";
    return [
      {
        // Sitewide security headers — HSTS in particular is a scored check in SEO
        // audits (SEO Site Checkup, Lighthouse best-practices).
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Cache-Control", value: ONE_HOUR },
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "X-Robots-Tag", value: "index, follow" },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: ONE_HOUR }],
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: ONE_HOUR }],
      },
      {
        source: "/uploads/:path*",
        headers: [{ key: "Cache-Control", value: ONE_YEAR }],
      },
      {
        // Logos, icons and the social card. Filenames are stable, so cache for a week, not forever.
        source: "/brand/:path*",
        headers: [{ key: "Cache-Control", value: ONE_WEEK }],
      },
      {
        // The booking script is requested with a version query string (see BookingScript).
        source: "/legacy/:path*",
        headers: [{ key: "Cache-Control", value: ONE_WEEK }],
      },
    ];
  },
};

export default nextConfig;
