const statements = require("../constants/statements");

const evaluateAnswers = (answers) => {
  let score = 0;

  const detailedResults = answers.map((answer, index) => {
    const correctAnswer = statements[index].correct;

    const isCorrect =
      answer.trim() === correctAnswer.trim();

    if (isCorrect) {
      score++;
    }

    return {
      question: statements[index].wrong,
      userAnswer: answer,
      correctAnswer,
      isCorrect,
    };
  });

  return {
    score,
    total: statements.length,
    isPerfect: score === statements.length,
    detailedResults,
  };
};

module.exports = evaluateAnswers;