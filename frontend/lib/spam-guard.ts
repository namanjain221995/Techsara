import type { NextRequest } from "next/server";

/**
 * Lightweight abuse protection for the public form endpoints (booking and contact).
 * Two checks, neither of which a real visitor will notice:
 *
 *  - A honeypot field ("confirm_ref") that is hidden from people and left empty by them.
 *    Automated form fillers tend to complete every field. The name means nothing on
 *    purpose: a field called "website" or "company" can be completed by a browser's own
 *    form-fill, which would lock out a genuine visitor.
 *  - A per-address rate limit, held in memory. It resets when the server restarts and
 *    is per instance, which is enough to blunt a burst from one source; it is not a
 *    substitute for a WAF rule if the site comes under sustained attack.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const MAX_TRACKED = 5000;

const hits = new Map<string, number[]>();

function clientAddress(req: NextRequest): string {
  // Cloudflare sets cf-connecting-ip; behind nginx the first x-forwarded-for entry is the client.
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export type GuardResult = { ok: true; body: Record<string, unknown> } | { ok: false; status: number; error: string };

/**
 * Applies both checks to a parsed JSON body and returns the body with the honeypot
 * field removed, ready to forward upstream. `scope` keeps the two forms' limits apart.
 */
export function guardSubmission(req: NextRequest, scope: string, body: unknown): GuardResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, status: 400, error: "Invalid request body." };
  }

  const { confirm_ref: trap, ...rest } = body as Record<string, unknown>;
  if (typeof trap === "string" && trap.trim() !== "") {
    // Do not tell an automated client why it failed.
    return { ok: false, status: 400, error: "The request could not be processed." };
  }

  const key = `${scope}:${clientAddress(req)}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return { ok: false, status: 429, error: "Too many attempts. Please wait a few minutes and try again." };
  }
  recent.push(now);
  hits.set(key, recent);

  // Keep the map bounded: drop the oldest entries if it ever grows large.
  if (hits.size > MAX_TRACKED) {
    for (const stale of Array.from(hits.keys()).slice(0, hits.size - MAX_TRACKED)) hits.delete(stale);
  }

  return { ok: true, body: rest };
}
