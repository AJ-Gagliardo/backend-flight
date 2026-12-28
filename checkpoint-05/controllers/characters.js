const service = require("../services/characters");
const { parseId, parseMinHp, characterInput } = require("../lib/validation");
async function listCharacters(req, res) {
  res.json(await service.list(parseMinHp(req.query.minHp)));
}
async function getCharacter(req, res) {
  res.json(await service.get(parseId(req.params.id)));
}
async function createCharacter(req, res) {
  res.status(201).json(await service.create(characterInput(req.body)));
}
async function updateCharacter(req, res) {
  const id = parseId(req.params.id);
  const patch = characterInput(req.body, true);
  res.json(await service.update(id, patch));
}
async function deleteCharacter(req, res) {
  await service.remove(parseId(req.params.id));
  res.status(204).end();
}
module.exports = { listCharacters, getCharacter, createCharacter, updateCharacter, deleteCharacter };
