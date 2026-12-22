/**
 * Signed invite codes for event registration — no database needed.
 *
 * code = serial + HMAC-SHA256(secret, "<event slug>:<serial>"), truncated to 8 base32 characters.
 *
 * - Only someone holding INVITE_CODE_SECRET can mint a code that verifies.
 * - The event slug is part of the signature, so a code works for one gathering only.
 * - Codes are not stored, so they cannot be marked "used": the admin email shows the code,
 *   which is how the team spots a code being shared. Changing the secret invalidates every code.
 *
 * Imported by the event-registration server action and by scripts/invite-codes.ts (run with
 * plain Node), so it uses relative imports with explicit extensions and nothing Next-specific.
 */
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import {
  INVITE_ALPHABET,
  SERIAL_LENGTH,
  SIGNATURE_LENGTH,
  formatInviteCode,
  isWellFormedInviteCode,
  normalizeInviteCode,
} from "../lib/invite-code.ts";

/** Secrets shorter than this are rejected: a short secret could be guessed from a few codes. */
export const MIN_SECRET_LENGTH = 32;

function signature(secret: string, eventSlug: string, serial: string): string {
  const mac = createHmac("sha256", secret).update(`${eventSlug}:${serial}`).digest();
  // 8 base32 characters = 40 bits, taken 5 bits at a time from the start of the MAC.
  let out = "";
  for (let i = 0; i < SIGNATURE_LENGTH; i++) {
    const bit = i * 5;
    const byte = bit >> 3;
    const pair = (mac[byte] << 8) | mac[byte + 1];
    out += INVITE_ALPHABET[(pair >> (11 - (bit & 7))) & 31];
  }
  return out;
}

function assertSecret(secret: string) {
  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(`INVITE_CODE_SECRET must be at least ${MIN_SECRET_LENGTH} characters.`);
  }
}

/** A new random code for the given event, formatted XXXX-XXXX-XXXX. */
export function createInviteCode(secret: string, eventSlug: string): string {
  assertSecret(secret);
  let serial = "";
  for (let i = 0; i < SERIAL_LENGTH; i++) serial += INVITE_ALPHABET[randomInt(INVITE_ALPHABET.length)];
  return formatInviteCode(serial + signature(secret, eventSlug, serial));
}

/** True when the code was minted with this secret for this event. */
export function verifyInviteCode(secret: string, eventSlug: string, raw: string): boolean {
  if (secret.length < MIN_SECRET_LENGTH || !isWellFormedInviteCode(raw)) return false;
  const code = normalizeInviteCode(raw);
  const expected = Buffer.from(signature(secret, eventSlug, code.slice(0, SERIAL_LENGTH)));
  const given = Buffer.from(code.slice(SERIAL_LENGTH));
  return timingSafeEqual(expected, given);
}
