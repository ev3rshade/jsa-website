// Queries: add to src/lib/store.ts
// Pass values as $1, $2, never inside the SQL string. Filter private rows by userId, so nobody can reach another member's rows by guessing an id. Row types match db/schema.sql.

type Note = { id: number; userId: string; text: string };

export const listNotes = (userId: string) => rows<Note>(`select * from "notes" where "userId" = $1 order by "id" desc`, [userId]);
export const addNote = (userId: string, text: string) => pool.query(`insert into "notes" ("userId", "text") values ($1, $2)`, [userId, text]);
export const deleteNote = (userId: string, id: number) => pool.query(`delete from "notes" where "id" = $1 and "userId" = $2`, [id, userId]);
