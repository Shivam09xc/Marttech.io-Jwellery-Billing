/**
 * Lightweight in-memory sliding-window rate limiter for public endpoints.
 * Suitable for single-instance Node deployments; swap for Redis in multi-instance setups.
 */
export class SlidingWindowRateLimiter {
  #hits = new Map()
  #windowMs
  #maxRequests

  constructor({ windowMs = 15 * 60 * 1000, maxRequests = 5 } = {}) {
    this.#windowMs = windowMs
    this.#maxRequests = maxRequests
  }

  check(key) {
    const now = Date.now()
    const cutoff = now - this.#windowMs
    const timestamps = (this.#hits.get(key) ?? []).filter((ts) => ts > cutoff)

    if (timestamps.length >= this.#maxRequests) {
      const oldest = timestamps[0]
      const retryAfterSeconds = Math.ceil((oldest + this.#windowMs - now) / 1000)
      this.#hits.set(key, timestamps)
      return { allowed: false, retryAfterSeconds }
    }

    timestamps.push(now)
    this.#hits.set(key, timestamps)
    return { allowed: true, retryAfterSeconds: 0 }
  }
}
