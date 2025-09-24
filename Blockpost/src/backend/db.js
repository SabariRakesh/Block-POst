const { Pool } = require("pg");

// ⚠️ Replace with your actual PostgreSQL credentials
const pool = new Pool({
  user: "postgres",     // your pgAdmin username
  host: "localhost",    // database host
  database: "blogdb",   // your database name
  password: "yourpassword", // your pgAdmin password
  port: 5432,           // default port
});

// Create table if not exists
async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255),
      content TEXT
    )
  `);
}

initDB().catch(console.error);

module.exports = pool;
