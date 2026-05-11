const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (email, hashed_password) VALUES (?, ?)",
    [email, hashed],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User created" });
    }
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, results) => {
      if (err || results.length === 0) return res.status(401).json({ error: "Invalid" });

      const user = results[0];
      const match = await bcrypt.compare(password, user.hashed_password);

      if (!match) return res.status(401).json({ error: "Invalid" });

      const token = jwt.sign({ id: user.id }, "SECRET_KEY");
      res.json({ token });
    }
  );
});

module.exports = router;