const express = require("express");
const c = require("../controllers/characters");

const router = express.Router();
router.get("/", c.listCharacters);
router.get("/:id", c.getCharacter);
router.post("/", c.createCharacter);
router.patch("/:id", c.updateCharacter);
router.delete("/:id", c.deleteCharacter);
module.exports = router;
