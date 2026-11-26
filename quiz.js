const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "What method removes whitespace from both ends of a string?",
    answer: "trim"
  },
  {
    question: "Which built-in method converts a string to all lowercase letters?",
    answer: "tolowercase"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  }
];

function startQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    // Prompt the user for input
    let userAnswer = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);

    if (userAnswer === null) {
      alert("Quiz cancelled!");
      return;
    }

    let formattedAnswer = userAnswer.toLowerCase().trim();

    if (formattedAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
  console.log(`Final Score: ${score} / ${quizQuestions.length}`);
}

// Start the game
startQuiz();