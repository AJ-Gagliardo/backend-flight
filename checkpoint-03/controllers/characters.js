const { characters, createId } = require("../data/characters");
const HttpError = require("../lib/http-error");
const { parseId, parseMinHp, characterInput } = require("../lib/validation");
function findCharacter(id) {
  const target = characters.find(c => c.id === id);
  if (!target) throw new HttpError(404, "Character not found");
  return target;
}
function listCharacters(req, res) {
  const minHp = parseMinHp(req.query.minHp);
  res.json(minHp === undefined ? characters : characters.filter(c => c.hp >= minHp));
}
function getCharacter(req, res) { res.json(findCharacter(parseId(req.params.id))); }
function createCharacter(req, res) {
  const value = characterInput(req.body);
  const item = { id: createId(), ...value };
  characters.push(item);
  res.status(201).json(item);
}
function updateCharacter(req, res) {
  const id = parseId(req.params.id);
  const patch = characterInput(req.body, true);
  const target = findCharacter(id);
  Object.assign(target, patch);
  res.json(target);
}
function deleteCharacter(req, res) {
  const id = parseId(req.params.id);
  const index = characters.findIndex(c => c.id === id);
  if (index === -1) throw new HttpError(404, "Character not found");
  characters.splice(index, 1);
  res.status(204).end();
}
module.exports = { listCharacters, getCharacter, createCharacter, updateCharacter, deleteCharacter };
