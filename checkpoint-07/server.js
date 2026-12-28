const app = require("./app");
const pool = require("./db/pool");
async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 64 || process.env.JWT_SECRET.startsWith("REPLACE")) {
    throw new Error("Set JWT_SECRET to 64 random hex characters in .env");
  }
  await pool.query("SELECT 1");
  app.listen(Number(process.env.PORT || 3000), "127.0.0.1", () => console.log("API and database ready"));
}
start().catch(async err => {
  console.error("Cannot start API:", err.message);
  await pool.end();
  process.exitCode = 1;
});
