const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionEl = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const timerEl = document.getElementById("timer");
const questionCounterEl = document.getElementById("question-counter");
const progressBar = document.getElementById("progress");

const resultText = document.getElementById("result-text");
const highScoreText = document.getElementById("high-score-text");

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let questions = [];
let username = "";

// Question bank
const questionBank = {
  general: [
    { question: "Capital of India?", answers: ["Delhi", "Mumbai", "Kolkata", "Chennai"], correct: "Delhi" },
    { question: "Currency of Japan?", answers: ["Yuan", "Yen", "Won", "Dollar"], correct: "Yen" },
    { question: "Who wrote 'Ramayana'?", answers: ["Tulsidas", "Valmiki", "Kalidasa", "Ved Vyas"], correct: "Valmiki" },
    { question: "Largest planet in Solar System?", answers: ["Earth", "Mars", "Jupiter", "Saturn"], correct: "Jupiter" },
    { question: "National flower of India?", answers: ["Rose", "Lotus", "Lily", "Sunflower"], correct: "Lotus" },
    { question: "Which country is called the 'Land of Rising Sun'?", answers: ["China", "Japan", "Korea", "Thailand"], correct: "Japan" },
    { question: "Taj Mahal is located in?", answers: ["Delhi", "Agra", "Jaipur", "Lucknow"], correct: "Agra" },
    { question: "First Prime Minister of India?", answers: ["Mahatma Gandhi", "Nehru", "Sardar Patel", "Rajendra Prasad"], correct: "Nehru" },
    { question: "Which ocean is the largest?", answers: ["Atlantic", "Pacific", "Indian", "Arctic"], correct: "Pacific" },
    { question: "Where are the Pyramids located?", answers: ["India", "Mexico", "Egypt", "Iraq"], correct: "Egypt" }
  ],
  science: [
    { question: "H2O is?", answers: ["Oxygen", "Hydrogen", "Water", "Helium"], correct: "Water" },
    { question: "Earth revolves around?", answers: ["Moon", "Sun", "Mars", "Venus"], correct: "Sun" },
    { question: "Human heart has how many chambers?", answers: ["2", "4", "6", "3"], correct: "4" },
    { question: "Smallest unit of life?", answers: ["Atom", "Cell", "Molecule", "Tissue"], correct: "Cell" },
    { question: "Which vitamin is from sunlight?", answers: ["A", "B12", "C", "D"], correct: "D" },
    { question: "Planet known as Red Planet?", answers: ["Mars", "Venus", "Mercury", "Saturn"], correct: "Mars" },
    { question: "Speed of light?", answers: ["3x10^5 km/s", "300 m/s", "1500 m/s", "100 km/s"], correct: "3x10^5 km/s" },
    { question: "Gas used by plants in photosynthesis?", answers: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correct: "Carbon dioxide" },
    { question: "Blood is pumped by?", answers: ["Lungs", "Heart", "Brain", "Kidneys"], correct: "Heart" },
    { question: "Which organ purifies blood?", answers: ["Heart", "Kidneys", "Lungs", "Liver"], correct: "Kidneys" }
  ],
  sports: [
    { question: "Number of players in cricket team?", answers: ["9", "10", "11", "12"], correct: "11" },
    { question: "Which country won FIFA 2022?", answers: ["Argentina", "France", "Brazil", "Germany"], correct: "Argentina" },
    { question: "Olympics are held every ___ years?", answers: ["2", "3", "4", "5"], correct: "4" },
    { question: "Highest score in ODI cricket?", answers: ["264", "200", "186", "250"], correct: "264" },
    { question: "Sachin Tendulkar is associated with?", answers: ["Football", "Hockey", "Cricket", "Tennis"], correct: "Cricket" },
    { question: "Which sport uses a shuttlecock?", answers: ["Tennis", "Badminton", "Squash", "Table Tennis"], correct: "Badminton" },
    { question: "Host country of 2016 Olympics?", answers: ["China", "Brazil", "UK", "Japan"], correct: "Brazil" },
    { question: "Who is called 'The King of Football'?", answers: ["Pele", "Messi", "Ronaldo", "Maradona"], correct: "Pele" },
    { question: "Basketball is played with how many players (per team)?", answers: ["5", "7", "9", "11"], correct: "5" },
    { question: "Which sport is also called 'The Gentleman's Game'?", answers: ["Tennis", "Golf", "Cricket", "Hockey"], correct: "Cricket" }
  ]
};

// Start quiz
startBtn.addEventListener("click", () => {
  username = document.getElementById("username").value.trim();
  const category = document.getElementById("category").value;

  if (!username) {
    alert("Please enter your name!");
    return;
  }

  questions = shuffleArray([...questionBank[category]]);
  currentQuestionIndex = 0;
  score = 0;

  homeScreen.classList.remove("active");
  quizScreen.classList.add("active");

  startQuiz();
});

// Restart quiz
restartBtn.addEventListener("click", () => {
  resultScreen.classList.remove("active");
  homeScreen.classList.add("active");
});

// Quiz logic
function startQuiz() {
  showQuestion();
}

function showQuestion() {
  resetState();

  if (currentQuestionIndex >= questions.length) {
    endQuiz();
    return;
  }

  let q = questions[currentQuestionIndex];
  questionEl.innerText = q.question;
  questionCounterEl.innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  q.answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.innerText = ans;
    btn.addEventListener("click", () => selectAnswer(btn, q.correct));
    answerButtons.appendChild(btn);
  });

  startTimer();
  updateProgress();
}

function resetState() {
  clearInterval(timer);
  timeLeft = 15;
  timerEl.innerText = `${timeLeft}s`;
  nextBtn.style.display = "none";
  answerButtons.innerHTML = "";
}

function selectAnswer(btn, correctAnswer) {
  clearInterval(timer);

  if (btn.innerText === correctAnswer) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(button => {
    button.disabled = true;
    if (button.innerText === correctAnswer) {
      button.classList.add("correct");
    }
  });

  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  showQuestion();
});

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = `${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextBtn.style.display = "block";
      Array.from(answerButtons.children).forEach(btn => (btn.disabled = true));
    }
  }, 1000);
}

function updateProgress() {
  let progressPercent = ((currentQuestionIndex) / questions.length) * 100;
  progressBar.style.width = progressPercent + "%";
}

function endQuiz() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  resultText.innerText = `${username}, you scored ${score} out of ${questions.length}!`;

  let highScore = localStorage.getItem("quizHighScore") || 0;
  if (score > highScore) {
    localStorage.setItem("quizHighScore", score);
    highScore = score;
  }
  highScoreText.innerText = `🏆 High Score: ${highScore}`;
}

// Utility: shuffle
function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
