// ✅ Function hoisting (you can call setupQuiz before it's defined)
setupQuiz();

// ✅ Closure for score tracking
const scoreManager = (function () {
  let score = 0;
  return {
    increment: function () {
      score++;
    },
    getScore: function () {
      return score;
    }
  };
})();

// ✅ Quiz data using rest and default parameters
function getQuestions(...questions) {
  return questions.length ? questions : [
    {
      question: "What is JavaScript?",
      options: ["Programming Language", "Animal", "Toy"],
      answer: "Programming Language"
    }
  ];
}

// 🧠 Main quiz logic
function setupQuiz() {
  const questions = getQuestions(
    {
      question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "How To Make Lasagna", "Hot Mail"],
      answer: "Hyper Text Markup Language"
    },
    {
      question: "Which company developed JavaScript?",
      options: ["Microsoft", "Netscape", "Google"],
      answer: "Netscape"
    },
    {
      question: "What is React?",
      options: ["Library", "Game", "Browser"],
      answer: "Library"
    }
  );

  let currentIndex = 0;

  function showQuestion() {
    const current = questions[currentIndex] || {};
    const questionBox = document.getElementById("questionBox");
    const optionsBox = document.getElementById("options");

    if (!current.question) {
      questionBox.innerHTML = "🎉 Quiz Completed!";
      optionsBox.innerHTML = "";
      document.getElementById("nextBtn").style.display = "none";
      return;
    }

    questionBox.innerHTML = current.question;
    optionsBox.innerHTML = "";

    current.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.textContent = opt;

      // ✅ Using default parameter in event handler
      btn.onclick = function handleAnswer(selected = "") {
        if (selected === current.answer) {
          scoreManager.increment();
        }
        document.getElementById("score").textContent = scoreManager.getScore();
        currentIndex++;
        showQuestion();
      }.bind(null, opt); // bind selected value
      optionsBox.appendChild(btn);
    });
  }

  // Next button (works only if user skips)
  document.getElementById("nextBtn").addEventListener("click", function () {
    currentIndex++;
    showQuestion();
  });

  // Start quiz
  showQuestion();
}
