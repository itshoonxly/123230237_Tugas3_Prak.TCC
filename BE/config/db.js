const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "34.10.95.5",
  user: "notes_user",
  password: "Notes-237", 
  database: "notes_db",
  ssl: {
    rejectUnauthorized: false
  }
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

module.exports = db;