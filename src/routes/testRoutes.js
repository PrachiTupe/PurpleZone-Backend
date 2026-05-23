const express = require("express");

const {
  getStatements,
  submitAnswers,
} = require("../controllers/testController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/statements", protect, getStatements);

router.post("/submit", protect, submitAnswers);

module.exports = router;