const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "Root",
  database: "summitnip",
  port: 5432,
});

module.exports = pool;

