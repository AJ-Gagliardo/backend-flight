const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
// Frozen memory checkpoint: no database or secrets required.
const app = require("../../checkpoint-04/app");
test("CRUD and validation through HTTP", async () => {
  const created = await request(app).post("/characters").send({ name: "Mira", hp: 80 }).expect(201);
  const id = created.body.id;
  await request(app).patch(`/characters/${id}`).send({ hp: -1 }).expect(400);
  const patched = await request(app).patch(`/characters/${id}`).send({ hp: 0 }).expect(200);
  assert.equal(patched.body.hp, 0);
  assert.equal(patched.body.name, "Mira");
  await request(app).get(`/characters/${id}`).expect(200);
  await request(app).delete(`/characters/${id}`).expect(204);
  await request(app).get(`/characters/${id}`).expect(404);
});
