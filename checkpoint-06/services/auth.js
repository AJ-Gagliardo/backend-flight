const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/pool");
const HttpError = require("../lib/http-error");
const { objectBody } = require("../lib/validation");
function credentials(body) {
  objectBody(body);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = body.password;
  // Basic email shape; no deliverability verification in this practice app.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      typeof password !== "string" || password.length < 12 || Buffer.byteLength(password) > 72) {
    throw new HttpError(400, "Valid email and password (12+ characters, max 72 bytes) required");
  }
  return { email, password };
}
async function register(body) {
  const { email, password } = credentials(body);
  const hash = await bcrypt.hash(password, 12);
  try {
    const result = await pool.query(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email", [email, hash]
    );
    return result.rows[0];
  } catch (err) {
    if (err.code === "23505") throw new HttpError(409, "Email already registered");
    throw err;
  }
}
async function login(body) {
  const { email, password } = credentials(body);
  const result = await pool.query("SELECT id, password_hash FROM users WHERE email = $1", [email]);
  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw new HttpError(401, "Invalid credentials");
  }
  return { token: jwt.sign({}, process.env.JWT_SECRET, { subject: String(user.id), algorithm: "HS256", expiresIn: "1h" }) };
}
module.exports = { register, login };
