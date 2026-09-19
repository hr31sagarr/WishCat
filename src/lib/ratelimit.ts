// Simple sliding window in-memory rate limiter per IP

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const ipMap = new Map<string, RateLimitRecord>();

/**
 * Checks if an IP is rate-limited.
 * @param ip Client IP address
 * @param limit Max allowed requests within the window (default: 20)
 * @param windowMs Time window in ms (default: 10 minutes)
 */
export function checkRateLimit(
  ip: string,
  limit = 20,
  windowMs = 10 * 60 * 1000
): { success: boolean; remaining: number; reset: number } {
  const now = Date.now();
  const record = ipMap.get(ip);

  // Clean expired entries periodically
  if (ipMap.size > 2000) {
    for (const [key, val] of ipMap.entries()) {
      if (val.resetAt < now) ipMap.delete(key);
    }
  }

  if (!record || record.resetAt < now) {
    ipMap.set(ip, {
      count: 1,
      resetAt: now + windowMs,
    });
    return { success: true, remaining: limit - 1, reset: now + windowMs };
  }

  if (record.count >= limit) {
    return { success: false, remaining: 0, reset: record.resetAt };
  }

  record.count += 1;
  return { success: true, remaining: limit - record.count, reset: record.resetAt };
}
