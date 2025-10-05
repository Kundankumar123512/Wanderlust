const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// ✅ MongoDB connection
const MONGO_URL = "mongodb+srv://kundan:FvGIPXrZWGDPGbFi@cluster0.ecqtqlc.mongodb.net/wanderlust";
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log(err));

// ✅ Serve static files like favicon.ico
app.use(express.static(path.join(__dirname, "public")));

// ✅ Example route
app.get("/", (req, res) => {
  res.send("Backend Server is running successfully!");
});

// ✅ Start the server
app.listen(8080, () => {
  console.log("Server running on http://localhost:8080");
});
