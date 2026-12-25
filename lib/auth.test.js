import "./pg-fixture.js";
import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
const { pool } = await import("./db.js");
const { getUser } = await import("./store.js");

process.env.BETTER_AUTH_SECRET = "test-secret-test-secret-test-secret";
process.env.BETTER_AUTH_URL = "http://localhost:3000";
const { auth } = await import("./auth.js");
const { internalAdapter } = await auth.$context;

const post = (path, body, cookie = "") =>
  auth.handler(new Request(`http://localhost:3000/api/auth/${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://localhost:3000", cookie },
    body: JSON.stringify(body),
  }));

test("a new account is a plain member, stores no Google tokens and cannot edit itself", async () => {
  const { id } = await internalAdapter.createUser({ name: "Aki", email: "aki@test.com", emailVerified: true, role: "officer" }, { method: "oauth", oauth: { providerId: "google" } });
  const user = await getUser(id);
  assert.equal(user.role, "member");
  assert.match(user.checkinToken, /^[0-9a-f]{32}$/);

  await internalAdapter.createAccount({ userId: id, providerId: "google", accountId: "1", accessToken: "a", refreshToken: "r", idToken: "i" });
  assert.deepEqual((await pool.query(`select "accessToken", "refreshToken", "idToken" from "account"`)).rows, [{ accessToken: null, refreshToken: null, idToken: null }]);

  const { token } = await internalAdapter.createSession(id);
  const signature = createHmac("sha256", process.env.BETTER_AUTH_SECRET).update(token).digest("base64");
  const cookie = `better-auth.session_token=${encodeURIComponent(`${token}.${signature}`)}`;
  assert.equal((await auth.api.getSession({ headers: new Headers({ cookie }) })).user.id, id);
  assert.equal((await post("update-user", { name: "Someone Else", role: "officer" }, cookie)).status, 404);
  assert.deepEqual(await getUser(id), user);
});

test("password sign-up is off", async () => {
  assert.equal((await post("sign-up/email", { name: "Eve", email: "eve@test.com", password: "password123" })).ok, false);
});
