import express from "express";
import config from "./config/config.js";
import connectDB from "./config/database.js";

const app = express();
// Test route
app.get("/", (req, res) => {
  res.send("Backend API is running!");
});

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
