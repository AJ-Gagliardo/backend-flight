const { Pool } = require("pg");
const pool = new Pool({ connectionTimeoutMillis: 3000 });
(async () => {
  try {
    console.log((await pool.query("SELECT current_database(), current_user")).rows[0]);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
