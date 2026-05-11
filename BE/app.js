const express = require("express");
const cors = require("cors");

const app = express();
const db = require("./config/db");
const notesRoutes = require("./routes/notesRoutes");
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api", notesRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});