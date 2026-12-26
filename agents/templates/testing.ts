// Test: add to src/lib/store.test.ts
// Runs against a real in-memory Postgres built from db/schema.sql. Run it with npm test.

const { addNote, deleteNote, listNotes } = await import("./store.ts");

test("members see and delete only their own notes", async () => {
  const [owner, other] = [await addUser("Note Owner"), await addUser("Note Other")];
  await addNote(owner, "Bring water");
  const [note] = await listNotes(owner);
  assert.equal(note.text, "Bring water");
  assert.deepEqual(await listNotes(other), []);
  await deleteNote(other, note.id);
  assert.equal((await listNotes(owner)).length, 1);
  await deleteNote(owner, note.id);
  assert.deepEqual(await listNotes(owner), []);
});
