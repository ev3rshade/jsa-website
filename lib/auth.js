import { betterAuth } from "better-auth";
import { pool } from "./db.js";

// Also reads BETTER_AUTH_SECRET and BETTER_AUTH_URL from the environment.
export const auth = betterAuth({
  database: pool,
  user: { modelName: "users" },
  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
  },
  // Officers check people in by name and photo, so members may not edit them here.
  disabledPaths: ["/update-user"],
  // The site never calls Google's APIs, so do not keep tokens that could leak.
  account: { updateAccountOnSignIn: false },
  databaseHooks: { account: { create: { before: async () => ({ data: { accessToken: null, refreshToken: null, idToken: null } }) } } },
});
