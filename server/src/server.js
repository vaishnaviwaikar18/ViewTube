require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const videoRoutes = require("./routes/videoRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = 5000;

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.use("/api/videos", videoRoutes);
app.use("/api/upload", uploadRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});