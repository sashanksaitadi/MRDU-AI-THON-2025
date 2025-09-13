const questions = [
  {
    level: "easy",
    question: "What is 2 + 2?",
    options: ["3", "4", "5"],
    answer: "4"
  },
  {
    level: "medium",
    question: "Capital of France?",
    options: ["Berlin", "Madrid", "Paris"],
    answer: "Paris"
  },
  {
    level: "hard",
    question: "Time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n log n)"],
    answer: "O(log n)"
  }
];

let currentIndex = 0;
let score = 0;

const questionBox = document.getElementById("question-box");
const optionsBox = document.getElementById("options-box");
const nextBtn = document.getElementById("next-btn");
const progressSummary = document.getElementById("progress-summary");

function loadQuestion() {
  const q = questions[currentIndex];
  questionBox.innerHTML = `<h3>${q.question}</h3>`;
  optionsBox.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsBox.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = questions[currentIndex].answer;
  if (selected === correct) score++;
  nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    showProgress();
  }
};

function showProgress() {
  questionBox.innerHTML = "";
  optionsBox.innerHTML = "";
  nextBtn.style.display = "none";
  progressSummary.textContent = `You scored ${score} out of ${questions.length}.`;
  localStorage.setItem("adaptiveScore", score);
}

// Firebase Auth
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      document.getElementById("auth-status").textContent = "Logged in!";
      showQuiz();
    })
    .catch(err => {
      document.getElementById("auth-status").textContent = err.message;
    });
}

function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => {
      document.getElementById("auth-status").textContent = "Account created!";
      showQuiz();
    })
    .catch(err => {
      document.getElementById("auth-status").textContent = err.message;
    });
}

function showQuiz() {
  document.getElementById("auth-section").style.display = "none";
  document.getElementById("quiz-section").style.display = "block";
  document.getElementById("progress-section").style.display = "block";
  loadQuestion();
}