const questions = [
  "What is the capital of India?",
  "Which planet is known as the Red Planet?",
  "What is the chemical symbol of water?",
  "Who wrote the Ramayana?",
  "Which language is used to style web pages?"
];

const answers = [
  "delhi",
  "mars",
  "h2o",
  "valmiki",
  "css"
];

// Score variable
let score = 0;

// Loop through each question
for (let i = 0; i < questions.length; i++) {

  // Ask question
  let userInput = prompt(questions[i]);

  // Process input: trim + lowercase
  userInput = userInput.trim().toLowerCase();

  // Compare with correct answer
  if (userInput === answers[i]) {
    alert("Correct!");
    score++;
  } else {
    alert("Wrong! Correct answer is: " + answers[i]);
  }
}

// Display final score
alert("Quiz finished! Your final score is: " + score + "/" + questions.length);