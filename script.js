const quizData = [
  {
    question: "Which programming language is commonly used for data analysis and machine learning?",
    options: ["Java", "C++", "Python", "HTML"],
    answer: "Python"
  },
  {
    question: "What does 'NaN' stand for in programming?",
    options: ["Not a Name", "Not a Node", "Not a Number", "Next as Null"],
    answer: "Not a Number"
  },
  {
    question: "Which library is primarily used for data visualization in Python?",
    options: ["NumPy", "Matplotlib", "TensorFlow", "Pandas"],
    answer: "Matplotlib"
  },
  {
    question: "What type of chart is best for showing proportions?",
    options: ["Bar chart", "Pie chart", "Line chart", "Scatter plot"],
    answer: "Pie chart"
  },
  {
    question: "Which Python library is used for handling large datasets and dataframes?",
    options: ["Matplotlib", "Pandas", "Seaborn", "SciPy"],
    answer: "Pandas"
  },
  {
    question: "Which SQL command is used to remove duplicate rows from results?",
    options: ["REMOVE", "UNIQUE", "DISTINCT", "DELETE"],
    answer: "DISTINCT"
  },
  {
    question: "Which of the following is a supervised learning algorithm?",
    options: ["K-Means Clustering", "Decision Tree", "Apriori", "DBSCAN"],
    answer: "Decision Tree"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "In Python, what does the 'len()' function do?",
    options: ["Creates a list", "Deletes an item", "Returns length", "Finds largest number"],
    answer: "Returns length"
  },
  {
    question: "What is the default port number for MySQL?",
    options: ["3306", "8080", "1433", "1521"],
    answer: "3306"
  },
  {
    question: "Which function is used to show the first few rows of a DataFrame in pandas?",
    options: ["show()", "top()", "head()", "start()"],
    answer: "head()"
  },
  {
    question: "Which of the following is NOT a type of machine learning?",
    options: ["Supervised", "Unsupervised", "Reinforcement", "Programmed"],
    answer: "Programmed"
  },
  {
    question: "What is used to train models in machine learning?",
    options: ["Textbooks", "Training data", "Algorithms only", "Graphs"],
    answer: "Training data"
  },
  {
    question: "Which method in JavaScript is used to parse JSON strings?",
    options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "JSON.decode()"],
    answer: "JSON.parse()"
  },
  {
    question: "Which of these is a Python web framework?",
    options: ["Vue", "Flask", "Spring", "Laravel"],
    answer: "Flask"
  },
  {
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "fun", "def", "define"],
    answer: "def"
  },
  {
    question: "Which of these is a valid variable name in JavaScript?",
    options: ["2ndName", "user-name", "_username", "user name"],
    answer: "_username"
  },
  {
    question: "Which ML library is developed by Google?",
    options: ["Scikit-learn", "PyTorch", "TensorFlow", "Theano"],
    answer: "TensorFlow"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Scripts",
      "Coded Style Syntax"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which of these languages is mainly used for statistical computing?",
    options: ["Python", "R", "JavaScript", "C#"],
    answer: "R"
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const questionEl = document.getElementById('question');
const optionsList = document.getElementById('options-list');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const progressBar = document.getElementById('progress-bar');

// 🎵 Sound effects
const correctSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3");
const wrongSound   = new Audio("https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3");
const winSound     = new Audio("https://assets.mixkit.co/active_storage/sfx/2025/2025-preview.mp3");

function loadQuestion() {
  resetTimer();
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsList.innerHTML = "";
  q.options.forEach(option => {
    const li = document.createElement('li');
    li.innerHTML = `<button class="option-btn">${option}</button>`;
    optionsList.appendChild(li);
  });

  document.querySelectorAll('.option-btn').forEach(button => {
    button.addEventListener('click', () => {
      clearInterval(timer);
      const selected = button.textContent;
      const correct = quizData[currentQuestion].answer;
      if (selected === correct) {
        score++;
        scoreEl.textContent = `Score: ${score}`;
        button.classList.add("correct");
        correctSound.play();
      } else {
        button.classList.add("wrong");
        wrongSound.play();
        document.querySelectorAll('.option-btn').forEach(btn => {
          if (btn.textContent === correct) {
            btn.classList.add("correct");
          }
        });
      }
      disableOptions();
    });
  });

  startTimer();
}

function disableOptions() {
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
  });
}

function startTimer() {
  timeLeft = 15;
  timeEl.textContent = timeLeft;
  progressBar.style.width = "100%";
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    progressBar.style.width = (timeLeft / 15) * 100 + "%";
    if (timeLeft === 0) {
      clearInterval(timer);
      disableOptions();
      const correct = quizData[currentQuestion].answer;
      document.querySelectorAll('.option-btn').forEach(btn => {
        if (btn.textContent === correct) {
          btn.classList.add("correct");
        }
      });
      wrongSound.play();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timeEl.textContent = "15";
  progressBar.style.width = "100%";
}

nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  questionEl.textContent = `🎉 You scored ${score} out of ${quizData.length}`;
  optionsList.innerHTML = "";
  nextBtn.disabled = true;
  document.getElementById('timer').style.display = "none";
  winSound.play();
  // 🎊 Confetti
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}

loadQuestion();
