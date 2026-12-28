const repo = require("../repositories/characters");
const HttpError = require("../lib/http-error");
function requireCharacter(item) {
  if (!item) throw new HttpError(404, "Character not found");
  return item;
}
async function list(minHp) { return repo.list(minHp); }
async function get(id) { return requireCharacter(await repo.find(id)); }
async function create(value) { return repo.create(value); }
async function update(id, patch) { return requireCharacter(await repo.update(id, patch)); }
async function remove(id) { requireCharacter(await repo.remove(id)); }
module.exports = { list, get, create, update, remove };
