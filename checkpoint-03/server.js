const express = require("express");
const characterRoutes = require("./routes/characters");
const app = express();
const { notFound, errorHandler } = require("./middleware/errors");
app.use(express.json({ limit: "16kb" }));
app.use("/characters", characterRoutes);
app.use(notFound);
app.use(errorHandler);
app.listen(Number(process.env.PORT || 3000), "127.0.0.1", () => {
  console.log("API ready on localhost");
});
