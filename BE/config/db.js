const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "34.172.113.167",
  user: "admin",
  password: "mypassword",
  database: "notes_123230237",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

module.exports = db;