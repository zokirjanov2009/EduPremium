const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD, // <-- bu yer string bo‘lishi shart
  port: process.env.PGPORT,
});

module.exports = pool;
