-- Run once in Neon's SQL editor. The first five tables are Better Auth's (camelCase names are what it expects).
begin;

create table "users" (
  "id" text primary key,
  "name" text not null check (length(trim("name")) between 1 and 80),
  "email" text not null unique,
  "emailVerified" boolean not null,
  "image" text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  -- Club columns. Better Auth is not told about these, so sign-in requests cannot set them.
  "role" text not null default 'member' check ("role" in ('member', 'officer')),
  "status" text not null default 'active' check ("status" in ('active', 'alumni')),
  "duesPaidSemester" text,
  "displayName" text,
  "strava" text,
  "stravaPublic" boolean not null default false,
  "instagram" text,
  "instagramPublic" boolean not null default false,
  -- Run ids of the stamps shown on the card, null where a slot is empty.
  "stampSlots" integer[] not null default '{null,null,null}',
  "checkinToken" text not null unique default replace(gen_random_uuid()::text, '-', '')
);

create table "session" (
  "id" text primary key,
  "expiresAt" timestamptz not null,
  "token" text not null unique,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null,
  "ipAddress" text,
  "userAgent" text,
  "userId" text not null references "users" ("id") on delete cascade
);
create index "session_userId_idx" on "session" ("userId");

create table "account" (
  "id" text primary key,
  "accountId" text not null,
  "providerId" text not null,
  "userId" text not null references "users" ("id") on delete cascade,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  "scope" text,
  "password" text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null
);
create index "account_userId_idx" on "account" ("userId");

create table "verification" (
  "id" text primary key,
  "identifier" text not null,
  "value" text not null,
  "expiresAt" timestamptz not null,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);
create index "verification_identifier_idx" on "verification" ("identifier");

create table "rateLimit" (
  "id" text primary key,
  "key" text not null unique,
  "count" integer not null,
  "lastRequest" bigint not null
);

-- Dates are Purdue wall-clock text (YYYY-MM-DD, YYYY-MM-DDTHH:MM), so no driver or server time zone can shift them.
create table "runs" (
  "id" integer primary key generated always as identity,
  "date" text not null,
  "title" text not null,
  "distanceMi" double precision,
  "finished" boolean not null default false
);

create table "events" (
  "id" integer primary key generated always as identity,
  "startsAt" text not null,
  "title" text not null,
  "place" text not null
);

create table "checkins" (
  "userId" text not null references "users" ("id") on delete cascade,
  "runId" integer not null references "runs" ("id") on delete cascade,
  "checkedBy" text references "users" ("id") on delete set null,
  "createdAt" timestamptz not null default now(),
  primary key ("userId", "runId")
);

-- Signed for a date and activity, not a run, so members can sign before an officer starts it.
-- No cascade: deleting a member must not silently delete a signed waiver.
create table "waivers" (
  "userId" text not null references "users" ("id"),
  "date" text not null,
  "activity" text not null,
  "signature" text not null,
  "guardian" text,
  "signedAt" timestamptz not null default now(),
  primary key ("userId", "date", "activity")
);

commit;
