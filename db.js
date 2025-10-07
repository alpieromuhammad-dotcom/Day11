const { Pool } = require("pg");

// Konfigurasi koneksi PostgreSQL
const pool = new Pool({
  user: "postgres",        
  host: "localhost",      
  database: "Day11-personalweb", 
  password: "admin",       
  port: 5432,             
});


pool.connect()
  .then(() => console.log("✅ PostgreSQL connected successfully"))
  .catch(err => console.error("❌ Connection error:", err));

module.exports = pool;
