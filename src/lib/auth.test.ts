import "./pg-fixture.ts";
import test from "node:test";
import assert from "node:assert/strict";
const { pool } = await import("./db.ts");
const { getUser } = await import("./store.ts");

process.env.BETTER_AUTH_SECRET = "test-secret-test-secret-test-secret";
process.env.BETTER_AUTH_URL = "http://localhost:3000";
const { auth, createResetToken } = await import("./auth.ts");

const post = (path: string, body: object, cookie = "") =>
  auth.handler(new Request(`http://localhost:3000/api/auth/${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://localhost:3000", cookie },
    body: JSON.stringify(body),
  }));
const login = { email: "aki@test.com", password: "correct horse" };

test("sign-up makes a plain member who can sign in but not edit their name or role", async () => {
  await post("sign-up/email", { name: "Mallory", email: "mallory@test.com", password: "correct horse", role: "officer" });
  const signUp = await post("sign-up/email", { ...login, name: "Aki" });
  assert.equal(signUp.status, 200);
  const user = (await getUser((await signUp.json()).user.id))!;
  assert.equal(user.role, "member");
  assert.match(user.checkinToken, /^[0-9a-f]{32}$/);
  assert.equal((await pool.query(`select 1 from "users" where "role" = 'officer'`)).rowCount, 0);
  assert.equal((await pool.query(`select 1 from "account" where "password" like '%correct horse%'`)).rowCount, 0);

  const signIn = await post("sign-in/email", login);
  assert.equal(signIn.status, 200);
  const cookie = signIn.headers.get("set-cookie")!.split(";")[0];
  assert.equal((await auth.api.getSession({ headers: new Headers({ cookie }) }))!.user.id, user.id);
  assert.equal((await post("update-user", { name: "Someone Else", role: "officer" }, cookie)).status, 404);
  assert.deepEqual(await getUser(user.id), user);
  assert.equal((await post("sign-in/email", { ...login, password: "wrong password" })).status, 401);
});

test("blank and oversized names are refused", async () => {
  for (const name of [" ", "x".repeat(81)]) assert.equal((await post("sign-up/email", { name, email: "long@test.com", password: "correct horse" })).ok, false);
  assert.equal((await pool.query(`select 1 from "users" where "email" = 'long@test.com'`)).rowCount, 0);
});

test("a reset link changes the password once, signs out old sessions and expires", async () => {
  const signIn = (password: string) => post("sign-in/email", { email: "reset@test.com", password });
  const { user } = await auth.api.signUpEmail({ body: { name: "Reset", email: "reset@test.com", password: "old password" } });
  const reset = (token: string, newPassword: string) => post("reset-password", { token, newPassword });
  const sessions = async () => (await pool.query(`select 1 from "session" where "userId" = $1`, [user.id])).rowCount;
  assert.equal(await sessions(), 1);

  const token = await createResetToken(user.id);
  assert.equal((await reset(token, "new password")).status, 200);
  assert.equal(await sessions(), 0);
  assert.equal((await reset(token, "third password")).status, 400);

  const expired = await createResetToken(user.id);
  await pool.query(`update "verification" set "expiresAt" = now() - interval '1 minute'`);
  assert.equal((await reset(expired, "third password")).status, 400);

  await pool.query(`delete from "rateLimit"`);
  assert.equal((await signIn("old password")).status, 401);
  assert.equal((await signIn("new password")).status, 200);
});

test("a reset link gives an old Google account a password", async () => {
  const { id } = await (await auth.$context).internalAdapter.createUser({ name: "G", email: "g@test.com", emailVerified: true }, { method: "oauth", oauth: { providerId: "google" } });
  await pool.query(`delete from "rateLimit"`);
  assert.equal((await post("reset-password", { token: await createResetToken(id), newPassword: "new password" })).status, 200);
  assert.equal((await post("sign-in/email", { email: "g@test.com", password: "new password" })).status, 200);
});
