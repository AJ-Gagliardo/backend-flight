const { Pool } = require("pg");
const fs = require("node:fs/promises");
const path = require("node:path");
const file = process.argv[2];
if (!["01-characters.sql", "02-auth.sql"].includes(file)) {
  console.error("Choose 01-characters.sql or 02-auth.sql");
  process.exit(1);
}
const pool = new Pool({ connectionTimeoutMillis: 3000 });
(async () => {
  try {
    const sql = await fs.readFile(path.join(__dirname, "sql", file), "utf8");
    await pool.query(sql);
    console.log("Schema ready: " + file);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
