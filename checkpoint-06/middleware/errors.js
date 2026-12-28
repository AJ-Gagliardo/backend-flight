const HttpError = require("../lib/http-error");
function notFound(req, res, next) {
  next(new HttpError(404, "Route not found"));
}
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON" });
  if (err.type === "entity.too.large") return res.status(413).json({ error: "Body too large" });
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
}
module.exports = { notFound, errorHandler };
