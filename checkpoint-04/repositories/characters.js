const { characters, createId } = require("../data/characters");
async function list(minHp) {
  return minHp === undefined ? [...characters] : characters.filter(c => c.hp >= minHp);
}
async function find(id) { return characters.find(c => c.id === id); }
async function create(value) {
  const item = { id: createId(), ...value };
  characters.push(item);
  return item;
}
async function update(id, patch) {
  const target = await find(id);
  if (!target) return undefined;
  Object.assign(target, patch);
  return target;
}
async function remove(id) {
  const index = characters.findIndex(c => c.id === id);
  if (index === -1) return false;
  characters.splice(index, 1);
  return true;
}
module.exports = { list, find, create, update, remove };
