/**
 * Generate or check invite codes for an event gathering.
 *
 *   npm run invite-codes -- --count 50
 *   npm run invite-codes -- --names guests.txt          (one name per line → CSV: name,code,link)
 *   npm run invite-codes -- --event worship-therapy-2027-02 --count 20
 *   npm run invite-codes -- --check 7KQ3-M9XD-A2BC
 *   npm run invite-codes -- --new-secret                (prints a fresh INVITE_CODE_SECRET)
 *
 * --event defaults to the newest gathering in src/content/events.ts.
 * Reads INVITE_CODE_SECRET (and SITE_URL, for links) from .env.local. The secret must be the
 * same one set in Vercel, or the codes won't be accepted on the live site.
 */
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { events } from "../src/content/events.ts";
import { MIN_SECRET_LENGTH, createInviteCode, verifyInviteCode } from "../src/server/invite-codes.ts";

const { values: args } = parseArgs({
  options: {
    event: { type: "string" },
    count: { type: "string" },
    names: { type: "string" },
    check: { type: "string" },
    "new-secret": { type: "boolean" },
  },
});

function fail(message: string): never {
  console.error(`✖ ${message}`);
  process.exit(1);
}

if (args["new-secret"]) {
  console.log(randomBytes(32).toString("base64url"));
  process.exit(0);
}

const secret = process.env.INVITE_CODE_SECRET ?? "";
if (!secret) fail("INVITE_CODE_SECRET is not set. Add it to .env.local (run with --new-secret to make one).");
if (secret.length < MIN_SECRET_LENGTH) fail(`INVITE_CODE_SECRET must be at least ${MIN_SECRET_LENGTH} characters (run with --new-secret to make one).`);

const slug = args.event ?? events[0]?.slug;
const event = events.find((e) => e.slug === slug);
if (!event) fail(`No event with slug "${slug}". Known: ${events.map((e) => e.slug).join(", ")}`);

if (args.check) {
  const ok = verifyInviteCode(secret, event.slug, args.check);
  console.log(ok ? `✔ Valid for ${event.slug}` : `✖ Not valid for ${event.slug}`);
  process.exit(ok ? 0 : 1);
}

const names = args.names
  ? readFileSync(args.names, "utf8")
      .split(/\r?\n/)
      .map((n) => n.trim())
      .filter(Boolean)
  : null;
const count = names ? names.length : Number(args.count ?? 1);
if (!Number.isInteger(count) || count < 1 || count > 5000) fail("--count must be a whole number from 1 to 5000.");

const site = (process.env.SITE_URL ?? "").replace(/\/+$/, "");
const link = (code: string) => (site ? `${site}/register?code=${code}` : "");
const csv = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

const seen = new Set<string>();
const rows: string[][] = [];
while (rows.length < count) {
  const code = createInviteCode(secret, event.slug);
  if (seen.has(code)) continue; // the 4-character serial can repeat across a large batch
  seen.add(code);
  rows.push([...(names ? [names[rows.length]] : []), code, ...(site ? [link(code)] : [])]);
}

console.error(`${count} invite code(s) for ${event.title} — ${event.dateLabel} (${event.slug})`);
if (!site) console.error("Tip: set SITE_URL in .env.local to also print personal registration links.");
console.log([...(names ? ["name"] : []), "code", ...(site ? ["link"] : [])].join(","));
for (const row of rows) console.log(row.map(csv).join(","));
