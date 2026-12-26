import { randomBytes } from "node:crypto";
import { betterAuth } from "better-auth";
import { pool } from "./db.ts";

export const auth = betterAuth({
  database: pool,
  user: { modelName: "users" },
  emailAndPassword: { enabled: true, revokeSessionsOnPasswordReset: true },
  disabledPaths: ["/update-user"],
  rateLimit: { storage: "database" },
});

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
