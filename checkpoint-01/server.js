const express = require("express");
const characterRoutes = require("./routes/characters");
const app = express();
app.use(express.json());
app.use("/characters", characterRoutes);
app.listen(Number(process.env.PORT || 3000), "127.0.0.1", () => {
  console.log("API ready on localhost");
});
