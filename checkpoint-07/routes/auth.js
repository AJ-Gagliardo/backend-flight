const router = require("express").Router();
const auth = require("../services/auth");
router.post("/register", async (req, res) => res.status(201).json(await auth.register(req.body)));
router.post("/login", async (req, res) => res.json(await auth.login(req.body)));
module.exports = router;
