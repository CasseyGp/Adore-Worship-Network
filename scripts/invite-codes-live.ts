/**
 * Runs scripts/invite-codes.ts with the live (production) database credentials, for commands that
 * read or change which codes have been used: --used, --release, --check.
 *
 *   npm run invite-codes:live -- --used
 *
 * Downloads the production env vars with `vercel env pull` into a temporary folder, loads them,
 * and deletes the folder before doing anything else — the credentials never stay on disk.
 * INVITE_CODE_SECRET is Sensitive in Vercel and can't be downloaded; it comes from .env.local.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "adore-invites-"));
try {
  const file = join(dir, ".env");
  try {
    execFileSync("vercel", ["env", "pull", file, "--environment=production", "--yes"], { stdio: ["ignore", "ignore", "pipe"] });
  } catch (err) {
    console.error("✖ Could not download production env vars. Is the Vercel CLI logged in and this folder linked?");
    console.error(String((err as { stderr?: Buffer }).stderr ?? err));
    process.exit(1);
  }
  const secret = process.env.INVITE_CODE_SECRET;
  process.loadEnvFile(file);
  // Sensitive values download as empty; keep the one from .env.local.
  if (secret) process.env.INVITE_CODE_SECRET = secret;
} finally {
  rmSync(dir, { recursive: true, force: true });
}

await import("./invite-codes.ts");
