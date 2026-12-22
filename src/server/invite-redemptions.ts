/**
 * Single-use invite codes: records which codes have been redeemed, in Upstash Redis.
 *
 * Each redeemed code is one key, invite:<event slug>:<CODE>, written with SET … NX — Redis only
 * writes it if it doesn't exist yet, as one atomic step. Two people submitting the same code at
 * the same instant can't both get through: exactly one SET succeeds.
 *
 * Only codes whose signature already checks out (src/server/invite-codes.ts) ever reach Redis,
 * so made-up codes cost nothing and can't fill the database.
 *
 * Imported by the event-registration server action and by scripts/invite-codes.ts (plain Node),
 * so it uses relative imports with explicit extensions and nothing Next-specific.
 */
import { Redis } from "@upstash/redis";
import { formatInviteCode } from "../lib/invite-code.ts";

export interface Redemption {
  name: string;
  email: string;
  /** ISO time the code was redeemed */
  at: string;
}

/** The Redis connection from the Vercel Upstash integration's env vars, or null if not configured. */
export function getInviteStore(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? new Redis({ url, token }) : null;
}

const key = (eventSlug: string, code: string) => `invite:${eventSlug}:${formatInviteCode(code)}`;

/** Marks the code as used. True if this call claimed it; false if it was already used. */
export async function claimInviteCode(redis: Redis, eventSlug: string, code: string, redemption: Redemption): Promise<boolean> {
  const result = await redis.set(key(eventSlug, code), redemption, { nx: true });
  return result === "OK";
}

/** Makes a used code available again. True if it had been used. */
export async function releaseInviteCode(redis: Redis, eventSlug: string, code: string): Promise<boolean> {
  return (await redis.del(key(eventSlug, code))) > 0;
}

/** Who redeemed the code, if anyone. */
export async function getRedemption(redis: Redis, eventSlug: string, code: string): Promise<Redemption | null> {
  return redis.get<Redemption>(key(eventSlug, code));
}

/** Every redeemed code for the event, oldest first. */
export async function listRedemptions(redis: Redis, eventSlug: string): Promise<Array<Redemption & { code: string }>> {
  const prefix = `invite:${eventSlug}:`;
  const keys: string[] = [];
  let cursor: string | number = 0;
  do {
    const [next, batch]: [string | number, string[]] = await redis.scan(cursor, { match: `${prefix}*`, count: 500 });
    keys.push(...batch);
    cursor = next;
  } while (String(cursor) !== "0");
  if (keys.length === 0) return [];
  const values = await redis.mget<Redemption[]>(...keys);
  return keys
    .map((k, i) => ({ code: k.slice(prefix.length), ...(values[i] as Redemption) }))
    .filter((r) => r.at)
    .sort((a, b) => a.at.localeCompare(b.at));
}
