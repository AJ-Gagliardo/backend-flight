const express = require("express");
const c = require("../controllers/characters");
const router = express.Router();
router.get("/", c.listCharacters);
router.get("/:id", c.getCharacter);
router.post("/", c.createCharacter);
module.exports = router;
