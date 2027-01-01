const express = require("express");
const app = express();

class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

app.get("/tickets/:id", (req, res) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) throw new AppError(400, "Invalid ID");
  if (req.params.id !== "1") throw new AppError(404, "Ticket not found");
  res.json({ id: 1, event: "Concert" });
});

// This is reached if no matching route answered.
app.use((req, res, next) => next(new AppError(404, "Route not found")));

// Four parameters tell Express this is error middleware.
app.use((err, req, res, next) => {
  if (err instanceof AppError)
    return res.status(err.status).json({ error: err.message });
  res.status(500).json({ error: "Internal server error" });
});
app.listen(3000, "127.0.0.1", () => console.log("Ticket API ready"));
