const express = require("express");
const mongoose = require("mongoose");
const flashcardRoutes = require("./routes/flashcard");

const app = express();
app.use(express.json());

// MongoDB connection (change if you use a different URI)
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/flashcards";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => {
    console.error("❌ DB connection error:", err.message || err);
    process.exit(1);
  });

app.use("/", flashcardRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));