const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const recipeRoutes = require("./routes/recipes");

const app = express();

console.log("Starting server..."); // debug line

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/recipes", recipeRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});