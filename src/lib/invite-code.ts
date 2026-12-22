/**
 * Invite-code format — pure helpers, safe on both client and server (no imports).
 *
 * A code is 12 characters from the Crockford base32 alphabet, shown as XXXX-XXXX-XXXX:
 * 4 random "serial" characters, then an 8-character signature (see src/server/invite-codes.ts).
 * Crockford's alphabet has no I, L, O or U, and we read I/L as 1 and O as 0, so codes
 * survive being read aloud, handwritten or retyped from a phone screen.
 */

export const INVITE_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const SERIAL_LENGTH = 4;
export const SIGNATURE_LENGTH = 8;
export const INVITE_CODE_LENGTH = SERIAL_LENGTH + SIGNATURE_LENGTH;

/** Uppercases, drops spaces and dashes, and maps look-alike letters to digits. */
export function normalizeInviteCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[\s-]/g, "")
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1");
}

/** True when the code has the right length and alphabet (it says nothing about validity). */
export function isWellFormedInviteCode(raw: string): boolean {
  const code = normalizeInviteCode(raw);
  return code.length === INVITE_CODE_LENGTH && [...code].every((c) => INVITE_ALPHABET.includes(c));
}

/** "7KQ3M9XDA2BC" → "7KQ3-M9XD-A2BC" */
export function formatInviteCode(raw: string): string {
  const code = normalizeInviteCode(raw);
  return code.match(/.{1,4}/g)?.join("-") ?? code;
}
