const express = require("express");
const app = express();

app.get("/test", (req, res) => {
  throw new Error("something went wrong");
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(3001);
