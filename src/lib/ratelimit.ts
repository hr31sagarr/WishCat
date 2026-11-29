// Simple in-memory rate limiter
const store = new Map<string, { count: number; firstRequest: number }>();

/**
 * Check rate limit for a given key.
 * @param key - IP or identifier
 * @param maxRequests - max requests allowed in the window
 * @param windowMs - time window in milliseconds
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { success: boolean; remaining: number; reset: number } {
  const now = Date.now();
  const record = store.get(key);

  if (!record || now - record.firstRequest > windowMs) {
    store.set(key, { count: 1, firstRequest: now });
    return { success: true, remaining: maxRequests - 1, reset: now + windowMs };
  }

  if (record.count >= maxRequests) {
    return {
      success: false,
      remaining: 0,
      reset: record.firstRequest + windowMs,
    };
  }

  record.count++;
  return {
    success: true,
    remaining: maxRequests - record.count,
    reset: record.firstRequest + windowMs,
  };
}
