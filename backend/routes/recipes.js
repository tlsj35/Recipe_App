const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, (req, res) => {
  db.query(
    "SELECT * FROM recipes WHERE user_id = ?",
    [req.user.id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

router.post("/", auth, (req, res) => {
  const { title, ingredients, instructions, tags, image_url } = req.body;

  db.query(
    "INSERT INTO recipes (user_id, title, ingredients, instructions, tags, image_url) VALUES (?, ?, ?, ?, ?, ?)",
    [req.user.id, title, ingredients, instructions, tags, image_url],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Recipe created" });
    }
  );
});

router.put("/:id", auth, (req, res) => {
  const {
    title,
    ingredients,
    instructions,
    tags,
    image_url
  } = req.body;

  db.query(
    `UPDATE recipes
     SET title=?, ingredients=?, instructions=?, tags=?, image_url=?
     WHERE id=? AND user_id=?`,
    [
      title,
      ingredients,
      instructions,
      tags,
      image_url,
      req.params.id,
      req.user.id
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Updated" });
    }
  );
});

router.delete("/:id", auth, (req, res) => {
  db.query(
    "DELETE FROM recipes WHERE id=? AND user_id=?",
    [req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Deleted" });
    }
  );
});

module.exports = router;