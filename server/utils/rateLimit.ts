/**
 * Sliding-window rate limiter kept in memory.
 *
 * Best effort: on Vercel each warm function instance has its own memory, so a
 * determined sender spread across instances gets a few more tries. That is
 * enough to stop one visitor (or a simple script) from flooding the inbox or
 * spending the Resend quota; Turnstile covers the rest when it is configured.
 */
export interface RateLimitResult {
  ok: boolean
  /** Seconds until the oldest counted request leaves the window. */
  retryAfter: number
}

export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, number[]>()

  return (key: string): RateLimitResult => {
    const now = Date.now()
    const recent = (buckets.get(key) ?? []).filter((time) => now - time < windowMs)

    if (recent.length >= limit) {
      buckets.set(key, recent)
      return { ok: false, retryAfter: Math.ceil((recent[0]! + windowMs - now) / 1000) }
    }

    recent.push(now)
    buckets.set(key, recent)

    // Keep the map from growing without bound on a long-lived instance.
    if (buckets.size > 5000) {
      for (const [bucketKey, times] of buckets) {
        if (times.every((time) => now - time >= windowMs)) buckets.delete(bucketKey)
      }
    }

    return { ok: true, retryAfter: 0 }
  }
}
