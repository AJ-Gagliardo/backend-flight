const service = require("../services/characters");
const { parseId, parseMinHp, characterInput } = require("../lib/validation");
async function listCharacters(req, res) {
  res.json(await service.list(req.user.id, parseMinHp(req.query.minHp)));
}
async function getCharacter(req, res) {
  res.json(await service.get(req.user.id, parseId(req.params.id)));
}
async function createCharacter(req, res) {
  res.status(201).json(await service.create(req.user.id, characterInput(req.body)));
}
async function updateCharacter(req, res) {
  res.json(await service.update(req.user.id, parseId(req.params.id), characterInput(req.body, true)));
}
async function deleteCharacter(req, res) {
  await service.remove(req.user.id, parseId(req.params.id));
  res.status(204).end();
}
module.exports = { listCharacters, getCharacter, createCharacter, updateCharacter, deleteCharacter };
