const repo = require("../repositories/characters");
const HttpError = require("../lib/http-error");
function required(item) {
  if (!item) throw new HttpError(404, "Character not found");
  return item;
}
async function list(ownerId, minHp) { return repo.list(ownerId, minHp); }
async function get(ownerId, id) { return required(await repo.find(ownerId, id)); }
async function create(ownerId, value) { return repo.create(ownerId, value); }
async function update(ownerId, id, patch) { return required(await repo.update(ownerId, id, patch)); }
async function remove(ownerId, id) { required(await repo.remove(ownerId, id)); }
module.exports = { list, get, create, update, remove };
