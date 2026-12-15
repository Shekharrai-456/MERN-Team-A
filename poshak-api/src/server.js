import express from "express";
import config from "./config/config.js";
import connectDB from "./config/database.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";



const app = express();
app.use(express.json());
connectDB();
// Test route
app.get("/", (req, res) => {
  res.send("Backend API is running!");
});

//route prefix
app.use("/api/user",userRoutes)
app.use("/api/auth",authRoutes)

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});