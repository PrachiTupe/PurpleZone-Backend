const statements = require("../constants/statements");

const Submission = require("../models/Submission");

const evaluateAnswers = require("../utils/evaluateAnswers");


// GET statements
const getStatements = async (req, res) => {
  try {
    const formattedStatements = statements.map((item) => item.wrong);

    res.status(200).json(formattedStatements);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// SUBMIT answers
const submitAnswers = async (req, res) => {
  try {
    const { answers } = req.body;

    // evaluate answers
    const result = evaluateAnswers(answers);

    // save submission
    const submission = await Submission.create({
      userId: req.user._id,
      correctedStatements: answers,
      score: result.score,
      isPerfect: result.isPerfect,
    });

    res.status(200).json({
      message: "Submission successful",
      result,
      submission,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getStatements,
  submitAnswers,
};