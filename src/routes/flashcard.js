const express = require("express");
const Flashcard = require("../models/Flashcard");
const detectSubject = require("../utils/subjectDetector");
const router = express.Router();

// Health check
router.get("/health", (req, res) => res.json({ status: "ok" }));

// Task 1: Add flashcard
router.post("/flashcard", async (req, res) => {
  try {
    const { student_id, question, answer } = req.body;
    if (!student_id || !question || !answer) {
      return res.status(400).json({ error: "Missing required fields: student_id, question, answer" });
    }

    const subject = detectSubject(question + " " + answer);

    const flashcard = new Flashcard({ student_id, question, answer, subject });
    await flashcard.save();

    return res.json({
      message: "Flashcard added successfully",
      subject
    });
  } catch (err) {
    console.error("POST /flashcard error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Task 2: Get mixed flashcards
// GET /get-subject?student_id=stu001&limit=5
router.get("/get-subject", async (req, res) => {
  try {
    const { student_id, limit } = req.query;
    if (!student_id) return res.status(400).json({ error: "Missing student_id query param" });

    const all = await Flashcard.find({ student_id }).lean();

    // Group by subject
    const grouped = {};
    all.forEach(card => {
      if (!grouped[card.subject]) grouped[card.subject] = [];
      grouped[card.subject].push(card);
    });

    // Pick one card per subject (if available) to maximize subject diversity,
    // then fill remaining slots with random cards.
    const chosen = [];
    Object.values(grouped).forEach(arr => {
      const pick = arr[Math.floor(Math.random() * arr.length)];
      chosen.push(pick);
    });

    // If limit > chosen.length, add random extras from the full pool excluding already chosen ids
    const maxItems = parseInt(limit || "5", 10);
    const chosenIds = new Set(chosen.map(c => c._id.toString()));
    const remainingPool = all.filter(c => !chosenIds.has(c._id.toString()));

    while (chosen.length < maxItems && remainingPool.length > 0) {
      const idx = Math.floor(Math.random() * remainingPool.length);
      chosen.push(remainingPool.splice(idx, 1)[0]);
    }

    // Shuffle final result
    for (let i = chosen.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
    }

    // Return only necessary fields
    const out = chosen.slice(0, maxItems).map(c => ({
      question: c.question,
      answer: c.answer,
      subject: c.subject
    }));

    return res.json(out);
  } catch (err) {
    console.error("GET /get-subject error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;