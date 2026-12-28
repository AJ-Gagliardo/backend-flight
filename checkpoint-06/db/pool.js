const { Pool } = require("pg");
const pool = new Pool({ connectionTimeoutMillis: 3000 });
pool.on("error", err => console.error("Idle database connection error", err));
module.exports = pool;
