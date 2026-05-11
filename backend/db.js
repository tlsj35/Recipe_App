const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "appuser",
  password: "password123",
  database: "recipes_app"
});

module.exports = db;