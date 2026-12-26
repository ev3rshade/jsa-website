-- Table: add to db/schema.sql, before commit;
-- Also run it in Neon's SQL editor. The app does not run this file.

create table "notes" (
  "id" integer primary key generated always as identity,
  "userId" text not null references "users" ("id") on delete cascade,
  "text" text not null
);
