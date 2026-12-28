import { createHash } from "crypto";
import { redis } from "./redis";

const TIMEOUT_MS = 3000;

function withTimeout<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Rate limit store did not answer")), TIMEOUT_MS);
  });
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer));
}

/** Counts one use and returns false once the limit is passed. Throws when Redis is unavailable. */
export async function takeRateLimit(scope: string, visitor: string, limit: number, windowSeconds: number) {
  // Only a hash is stored, and it disappears when the window ends.
  const id = createHash("sha256").update(`${scope}:${visitor}`).digest("hex").slice(0, 32);
  const key = `ratelimit:${scope}:${id}`;
  const replies = await withTimeout(redis.multi().incr(key).expire(key, windowSeconds, "NX").exec());
  const [error, count] = replies?.[0] ?? [new Error("No reply"), 0];
  if (error) throw error;
  return Number(count) <= limit;
}

export function visitorAddress(headers: Headers) {
  return headers.get("x-real-ip") || headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}
