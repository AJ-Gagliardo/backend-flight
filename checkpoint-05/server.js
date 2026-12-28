const app = require("./app");
const pool = require("./db/pool");
async function start() {
  await pool.query("SELECT 1");
  app.listen(Number(process.env.PORT || 3000), "127.0.0.1", () => console.log("API and database ready"));
}
start().catch(async err => {
  console.error("Cannot start API:", err.message);
  await pool.end();
  process.exitCode = 1;
});
