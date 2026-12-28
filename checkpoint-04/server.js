const app = require("./app");
app.listen(Number(process.env.PORT || 3000), "127.0.0.1", () => console.log("API ready on localhost"));
