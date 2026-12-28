const pool = require("../db/pool");
async function list(minHp) {
  const result = await pool.query(
    "SELECT id, name, hp FROM characters WHERE ($1::int IS NULL OR hp >= $1) ORDER BY id",
    [minHp ?? null]
  );
  return result.rows;
}
async function find(id) {
  const result = await pool.query("SELECT id, name, hp FROM characters WHERE id = $1", [id]);
  return result.rows[0];
}
async function create(value) {
  const result = await pool.query(
    "INSERT INTO characters (name, hp) VALUES ($1, $2) RETURNING id, name, hp",
    [value.name, value.hp]
  );
  return result.rows[0];
}
async function update(id, patch) {
  const result = await pool.query(
    "UPDATE characters SET name = COALESCE($1, name), hp = COALESCE($2, hp) WHERE id = $3 RETURNING id, name, hp",
    [patch.name ?? null, patch.hp ?? null, id]
  );
  return result.rows[0];
}
async function remove(id) {
  const result = await pool.query("DELETE FROM characters WHERE id = $1", [id]);
  return result.rowCount > 0;
}
module.exports = { list, find, create, update, remove };
