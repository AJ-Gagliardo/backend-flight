const characters = [
  { id: 1, name: "Nara", hp: 100 },
  { id: 2, name: "Rook", hp: 75 }
];
let nextId = 3;
function createId() { return nextId++; }
module.exports = { characters, createId };
