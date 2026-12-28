const { characters, createId } = require("../data/characters");

function listCharacters(req, res) {
  const minHp = req.query.minHp;
  const result =
    minHp === undefined
      ? characters
      : characters.filter((c) => c.hp >= Number(minHp));
  res.json(result);
}
function getCharacter(req, res) {
  const target = characters.find((c) => c.id === Number(req.params.id));
  if (!target) return res.status(404).json({ error: "Character not found" });
  res.json(target);
}
function createCharacter(req, res) {
  const { name, hp } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || !Number.isInteger(hp)) {
    return res
      .status(400)
      .json({ error: "Valid name and integer hp required" });
  }
  const character = { id: createId(), name: name.trim(), hp };
  characters.push(character);
  res.status(201).json(character);
}

function updateCharacter(req, res) {
  const id = Number(req.params.id);
  const target = characters.find((character) => character.id === id);
  if (!target) return res.status(404).json({ error: "character not found" });
  const { name, hp } = req.body ?? {};
  if (name !== undefined) target.name = name;
  if (hp !== undefined) target.hp = hp;
  res.json(target);
}

function deleteCharacter(req, res) {
  // console.log("trying to delete");
  const id = Number(req.params.id);
  const index = characters.findIndex((character) => character.id === id);
  if (index === -1) {
    res.status(404).json({ error: "character not found" });
  }
  characters.splice(index, 1);
  res.status(204).end();
  // console.log(index);
}
module.exports = {
  listCharacters,
  getCharacter,
  createCharacter,
  updateCharacter,
  deleteCharacter,
};
