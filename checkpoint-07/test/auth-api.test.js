const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const { randomUUID } = require("node:crypto");
// Opt in only with a working LOCAL practice database and schema 02.
if (process.env.RUN_DB_TESTS !== "1") {
  test("database tests (enable RUN_DB_TESTS=1)", { skip: true }, () => {});
} else {
  const app = require("../app");
  const pool = require("../db/pool");
  test.after(async () => pool.end());
  test("another user cannot read or change my character", async () => {
    const emails = [`a-${randomUUID()}@example.test`, `b-${randomUUID()}@example.test`];
    const password = "FlightPractice123!";
    try {
      const tokens = [];
      for (const email of emails) {
        await request(app).post("/auth/register").send({ email, password }).expect(201);
        const r = await request(app).post("/auth/login").send({ email, password }).expect(200);
        tokens.push(r.body.token);
      }
      await request(app).get("/characters").expect(401);
      const mine = await request(app).post("/characters").set("Authorization", `Bearer ${tokens[0]}`).send({ name: "Mira", hp: 100 }).expect(201);
      const url = `/characters/${mine.body.id}`;
      await request(app).get(url).set("Authorization", `Bearer ${tokens[1]}`).expect(404);
      await request(app).patch(url).set("Authorization", `Bearer ${tokens[1]}`).send({ hp: 0 }).expect(404);
      await request(app).delete(url).set("Authorization", `Bearer ${tokens[1]}`).expect(404);
      const r = await request(app).get(url).set("Authorization", `Bearer ${tokens[0]}`).expect(200);
      assert.equal(r.body.hp, 100);
    } finally {
      // Only remove the unique test accounts; FK cascade removes their characters.
      await pool.query("DELETE FROM users WHERE email = ANY($1::text[])", [emails]);
    }
  });
}
