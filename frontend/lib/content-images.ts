/**
 * Which remote images the site may pass through Next's image optimizer.
 *
 * Editors upload article and blog cover images to the content bucket at whatever size
 * they have, often one to two megabytes each. Served through the optimizer they are
 * resized and re-encoded for the visitor's screen. The optimizer will only fetch from the
 * hosts listed here, so it cannot be used to proxy arbitrary images.
 *
 * The same rule is applied in next.config.mjs (images.remotePatterns). Keep the two in step.
 *
 *  - In an environment with the content store configured, the bucket's own host.
 *  - INSIGHTS_IMAGE_HOSTS: extra hosts, comma separated, for an environment that reads
 *    published content from another site (see lib/insights.ts).
 */
export function contentImageHosts(): string[] {
  const hosts = new Set<string>();
  const { AWS_S3_BUCKET_NAME: bucket, AWS_REGION: region, INSIGHTS_IMAGE_HOSTS: extra } = process.env;
  if (bucket && region) hosts.add(`${bucket}.s3.${region}.amazonaws.com`);
  for (const host of (extra ?? "").split(",")) {
    if (host.trim()) hosts.add(host.trim());
  }
  return Array.from(hosts);
}

/** True when `url` is an https image on an allowed host under /images/. */
export function isOptimizableImage(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.pathname.startsWith("/images/") &&
      contentImageHosts().includes(parsed.hostname)
    );
  } catch {
    return false;
  }
}
