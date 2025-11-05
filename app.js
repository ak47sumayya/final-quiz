// ✅ Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCYIFq0BmQl_XCImsd9QPXKOQDOmhfRhcg",
  authDomain: "quizapp-fe0e3.firebaseapp.com",
  projectId: "quizapp-fe0e3",
  storageBucket: "quizapp-fe0e3.appspot.com",
  messagingSenderId: "1064767187423",
  appId: "1:1064767187423:web:e99a62cc351a9ee23b7c6a",
  measurementId: "G-VQD94VN5S6"
};

firebase.initializeApp(firebaseConfig);
firebase.analytics();
const database = firebase.database();

// ✅ Quiz Data
const quiz = [
  {
    q: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "High Text Making Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    q: "Which tag is used to create a hyperlink in HTML?",
    choices: ["<a>", "<link>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    q: "Which property in CSS is used to change text color?",
    choices: ["font-color", "color", "text-color", "background-color"],
    answer: "color"
  },
  {
    q: "Which CSS property controls the text size?",
    choices: ["font-style", "text-size", "font-size", "text-font"],
    answer: "font-size"
  },
  {
    q: "Which HTML tag is used to insert an image?",
    choices: ["<img>", "<picture>", "<image>", "<photo>"],
    answer: "<img>"
  },
  {
    q: "Which keyword is used to declare a variable in JavaScript?",
    choices: ["var", "int", "string", "variable"],
    answer: "var"
  },
  {
    q: "Which symbol is used for comments in CSS?",
    choices: ["// comment", "/* comment */", "<!-- comment -->", "# comment"],
    answer: "/* comment */"
  },
  {
    q: "Which event occurs when a user clicks on an HTML element?",
    choices: ["onmouseover", "onchange", "onclick", "onmouseclick"],
    answer: "onclick"
  },
  {
    q: "Which method is used to write content in the browser in JavaScript?",
    choices: ["console.log()", "document.write()", "print()", "alert()"],
    answer: "document.write()"
  },
  {
    q: "Which CSS property is used to set the background color?",
    choices: ["color", "bgcolor", "background-color", "background-style"],
    answer: "background-color"
  }
];

// ✅ Variables
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 120;

const questionContainer = document.getElementById("question-container");
const timerDisplay = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

// ✅ Show Question

function showQuestion(index) {
  questionContainer.innerHTML = "";
  const item = quiz[index];
  const div = document.createElement("div");
  div.classList.add("question");
  div.innerHTML = `<p>${index + 1}. ${item.q}</p>`;

  item.choices.forEach(choice => {
    const safeChoice = choice
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="radio" name="q${index}" value="${choice}">
      <span>${safeChoice}</span>
    `;
    div.appendChild(label);
  });

  questionContainer.appendChild(div);
  startTimer();
}










// ✅ Timer Functions
function startTimer() {
  clearInterval(timer);
  timeLeft = 120;
  updateTimer();
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `Time Left: ${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

// ✅ Next Question
function nextQuestion() {
  checkAnswer();
  currentQuestion++;
  if (currentQuestion < quiz.length) {
    showQuestion(currentQuestion);
    if (currentQuestion === quiz.length - 1) {
      nextBtn.style.display = "none";
      submitBtn.style.display = "block";
    }
  } else {
    endQuiz();
  }
}

// ✅ Check Answer
function checkAnswer() {
  const selected = document.querySelector(
    `input[name="q${currentQuestion}"]:checked`
  );
  if (selected) {
    const answer = selected.value;
    if (answer === quiz[currentQuestion].answer) {
      score++;
    }
  }
}

// ✅ Submit Quiz
submitBtn.addEventListener("click", () => {
  clearInterval(timer);
  checkAnswer();
  endQuiz();
});

// ✅ End Quiz
function endQuiz() {
  questionContainer.innerHTML = "";
  nextBtn.style.display = "none";
  submitBtn.style.display = "none";
  timerDisplay.style.display = "none";
  alert(`🎉 Quiz Finished!\nYou got ${score} out of ${quiz.length} correct.`);

  // Save score to Firebase
  database.ref("quizResults").push({
    score: score,
    total: quiz.length,
    date: new Date().toLocaleString()
  });
}

// ✅ Start Quiz
nextBtn.addEventListener("click", nextQuestion);
showQuestion(currentQuestion);
