import { cache } from "react";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "./auth";
import { getUser } from "./store";

// Reads the user row each request, so a role change applies immediately.
export const currentUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session ? getUser(session.user.id) : undefined;
});

export async function requireUser() {
  return (await currentUser()) ?? redirect("/login");
}

export async function requireOfficer() {
  const user = await requireUser();
  if (user.role !== "officer") notFound();
  return user;
}
