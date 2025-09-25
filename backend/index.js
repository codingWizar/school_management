// index.js

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Routes = require("./routes/route.js");

// Load environment variables first
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json({ limit: "10mb" }));
app.use(cors());

// Debugging: check if env is loaded
console.log("MONGO_URL from .env:", process.env.MONGO_URL);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ NOT CONNECTED TO NETWORK:", err));

// Routes
app.use("/", Routes);

// Server listen
app.listen(PORT, () => {
  console.log(`🚀 Server started at port ${PORT}`);
});
