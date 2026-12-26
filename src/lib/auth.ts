import { randomBytes } from "node:crypto";
import { betterAuth } from "better-auth";
import { pool } from "./db.ts";

// Also reads BETTER_AUTH_SECRET and BETTER_AUTH_URL from the environment.
// shortcut: emails are not verified and officers hand out password resets, switch both to email once the club has a domain to send email from.
export const auth = betterAuth({
  database: pool,
  user: { modelName: "users" },
  // A reset signs out every device, in case someone else knew the old password.
  emailAndPassword: { enabled: true, revokeSessionsOnPasswordReset: true },
  // Officers check people in by name, so members may not change it after sign-up.
  disabledPaths: ["/update-user"],
  // In-memory limits would reset per serverless instance and let password guessing through.
  rateLimit: { storage: "database" },
});

// Written the way Better Auth's own /reset-password endpoint reads it; that endpoint enforces expiry and single use.
export async function createResetToken(userId: string) {
  const token = randomBytes(24).toString("hex");
  const { internalAdapter } = await auth.$context;
  await internalAdapter.createVerificationValue({
    identifier: `reset-password:${token}`,
    value: userId,
    expiresAt: new Date(Date.now() + 60 * 60 * 1000),
  });
  return token;
}
