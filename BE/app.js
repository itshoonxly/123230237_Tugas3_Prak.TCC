const express = require("express");
const cors = require("cors");

const app = express();
const db = require("./config/db");
const notesRoutes = require("./routes/notesRoutes");

app.use(cors());
app.use(express.json());
app.use("/api", notesRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});