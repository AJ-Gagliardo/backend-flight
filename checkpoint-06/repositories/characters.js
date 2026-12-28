const pool = require("../db/pool");
async function list(ownerId, minHp) {
  const r = await pool.query(
    "SELECT id, name, hp FROM owned_characters WHERE owner_id = $1 AND ($2::int IS NULL OR hp >= $2) ORDER BY id",
    [ownerId, minHp ?? null]
  );
  return r.rows;
}
async function find(ownerId, id) {
  const r = await pool.query("SELECT id, name, hp FROM owned_characters WHERE owner_id = $1 AND id = $2", [ownerId, id]);
  return r.rows[0];
}
async function create(ownerId, value) {
  const r = await pool.query("INSERT INTO owned_characters (owner_id, name, hp) VALUES ($1, $2, $3) RETURNING id, name, hp", [ownerId, value.name, value.hp]);
  return r.rows[0];
}
async function update(ownerId, id, patch) {
  const r = await pool.query("UPDATE owned_characters SET name = COALESCE($1, name), hp = COALESCE($2, hp) WHERE owner_id = $3 AND id = $4 RETURNING id, name, hp", [patch.name ?? null, patch.hp ?? null, ownerId, id]);
  return r.rows[0];
}
async function remove(ownerId, id) {
  const r = await pool.query("DELETE FROM owned_characters WHERE owner_id = $1 AND id = $2", [ownerId, id]);
  return r.rowCount > 0;
}
module.exports = { list, find, create, update, remove };
