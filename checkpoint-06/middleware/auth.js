const jwt = require("jsonwebtoken");
const HttpError = require("../lib/http-error");
const { parseId } = require("../lib/validation");
function requireAuth(req, res, next) {
  const match = req.get("authorization")?.match(/^Bearer (\S+)$/i);
  if (!match) return next(new HttpError(401, "Bearer token required"));
  try {
    const payload = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ["HS256"] });
    req.user = { id: parseId(payload.sub) };
  } catch {
    return next(new HttpError(401, "Invalid or expired token"));
  }
  next();
}
module.exports = requireAuth;
