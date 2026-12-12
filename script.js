
const questions = [
  {
    question: "Quel est le rêve de Luffy dans One Piece ?",
    answers: [
      "Devenir Hokage",
      "Devenir le Roi des Pirates",
      "Devenir un Marine",
      "Devenir médecin"
    ],
    correct: 1
  },
  {
    question: "Comment s'appelle le village de Naruto ?",
    answers: [
      "Village de Suna",
      "Village de Kiri",
      "Village de Konoha",
      "Village de Kumo"
    ],
    correct: 2
  },
  {
    question: "Qui est le père de Gohan dans Dragon Ball ?",
    answers: [
      "Vegeta",
      "Piccolo",
      "Goku",
      "Trunks"
    ],
    correct: 2
  },
  {
    question: "Comment s'appelle la sœur de Tanjiro ?",
    answers: [
      "Sakura",
      "Nezuko",
      "Hinata",
      "Nami"
    ],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
  currentQuestion = 0;
  score = 0;

  document.getElementById("home").classList.add("hidden");
  document.getElementById("result").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];

  document.getElementById("question").textContent =
    question.question;

  document.getElementById("progress").textContent =
    `Question ${currentQuestion + 1} / ${questions.length}`;

  const answersContainer = document.getElementById("answers");
  answersContainer.innerHTML = "";

  document.getElementById("next").disabled = true;

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answersContainer.appendChild(button);
  });
}

function checkAnswer(selectedIndex) {
  const question = questions[currentQuestion];
  const buttons = document.querySelectorAll("#answers button");

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (selectedIndex === question.correct) {
    score++;
    buttons[selectedIndex].textContent += " ✅";
  } else {
    buttons[selectedIndex].textContent += " ❌";
    buttons[question.correct].textContent += " ✅";
  }

  document.getElementById("next").disabled = false;
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("score").textContent =
    `Tu as obtenu ${score} / ${questions.length} bonnes réponses !`;
}

function restartQuiz() {
  startQuiz();
}
