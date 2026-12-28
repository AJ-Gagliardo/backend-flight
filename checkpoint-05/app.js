const express = require("express");
const characterRoutes = require("./routes/characters");
const { notFound, errorHandler } = require("./middleware/errors");
const app = express();
app.use(express.json({ limit: "16kb" }));
app.use("/characters", characterRoutes);
app.use(notFound);
app.use(errorHandler);
module.exports = app;
