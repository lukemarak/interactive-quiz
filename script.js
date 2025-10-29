const quizForm = document.getElementById("quiz-form");
const resultsDiv = document.getElementById("results");
const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");
const timerDiv = document.getElementById("timer");

// ✅ Question bank with hints, images, videos
const questionBank = [
  {
    question: "What is the correct HTML element for the largest heading?",
    choices: ["<heading>", "<h1>", "<head>", "<h6>"],
    correct: 1,
    hint: "The largest heading in HTML is h1.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/HTML5_Badge.svg/100px-HTML5_Badge.svg.png",
    video: null
  },
  {
    question: "Which CSS property controls the text size?",
    choices: ["font-style", "text-size", "font-size", "text-style"],
    correct: 2,
    hint: "The font-size property adjusts the text size.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/CSS3_logo_and_wordmark.svg/100px-CSS3_logo_and_wordmark.svg.png",
    video: null
  },
  {
    question: "Which JavaScript method selects an element by ID?",
    choices: [
      "document.getElementsByClassName()",
      "document.querySelectorAll()",
      "document.getElementById()",
      "window.getElement()"
    ],
    correct: 2,
    hint: "Use getElementById() to select by ID.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/JavaScript-logo.png/100px-JavaScript-logo.png",
    video: null
  },
  {
    question: "Include an external JS file using?",
    choices: ["<script src='...'></script>", "<js src='...'></js>", "<link rel='script' href='...'>", "<script href='...'>"],
    correct: 0,
    hint: "The script tag with src attribute is used.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Blue_script_icon.png/100px-Blue_script_icon.png",
    video: null
  },
  {
  question: "Attribute for alternate text for an image?",
  choices: ["alt", "title", "src", "caption"],
  correct: 0,
  hint: "The alt attribute provides alternative text.",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/PNG_transparency_demonstration_1.png/100px-PNG_transparency_demonstration_1.png",
  video: null
}
];

// ✅ Render quiz dynamically
function renderQuiz() {
  quizForm.innerHTML = "";
  questionBank.forEach((q, index) => {
    const fieldset = document.createElement("fieldset");
    fieldset.dataset.questionIndex = index;

    const legend = document.createElement("legend");
    legend.textContent = `${index + 1}. ${q.question}`;
    fieldset.appendChild(legend);

    // Add image if exists
    if (q.image) {
      const img = document.createElement("img");
      img.src = q.image;
      img.alt = "Related visual";
      fieldset.appendChild(img);
    }

    // Add video if exists
    if (q.video) {
      const vid = document.createElement("video");
      vid.src = q.video;
      vid.controls = true;
      fieldset.appendChild(vid);
    }

    q.choices.forEach((choice, i) => {
      const label = document.createElement("label");
      label.className = "choice";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q${index}`;
      input.value = i;
      input.required = true;

      label.appendChild(input);
      label.appendChild(document.createTextNode(` ${choice}`));

      // Add hint
      if (q.hint) {
        const hintSpan = document.createElement("span");
        hintSpan.className = "hint";
        hintSpan.textContent = ` (${q.hint})`;
        label.appendChild(hintSpan);
      }

      fieldset.appendChild(label);
    });

    quizForm.appendChild(fieldset);
  });
}

// ✅ Timer functionality
let totalTime = 120; // seconds
let timerInterval;
function startTimer() {
  timerDiv.textContent = `⏰ Time left: ${totalTime}s`;
  timerInterval = setInterval(() => {
    totalTime--;
    timerDiv.textContent = `⏰ Time left: ${totalTime}s`;
    if (totalTime <= 0) {
      clearInterval(timerInterval);
      calculateScore();
      disableQuiz();
      resultsDiv.textContent += " (Time's up!)";
    }
  }, 1000);
}

// ✅ Calculate score and highlight answers
function calculateScore() {
  clearInterval(timerInterval); // stop the timer
  let score = 0;

  questionBank.forEach((q, index) => {
    // Properly get the selected input
    const selectedInput = quizForm.querySelector(`input[name="q${index}"]:checked`);
    const selected = selectedInput ? parseInt(selectedInput.value) : null;

    const labels = quizForm.querySelectorAll(`fieldset[data-question-index="${index}"] label.choice`);

    // Highlight correct/incorrect
    labels.forEach((label, i) => {
      label.classList.remove("correct", "incorrect"); // reset first
      if (i === q.correct) label.classList.add("correct");
      if (selected !== null && i === selected && i !== q.correct) label.classList.add("incorrect");
    });

    if (selected === q.correct) score++;
  });

  resultsDiv.textContent = `You scored ${score} out of ${questionBank.length} questions correctly!`;
}


// ✅ Disable quiz after submission
function disableQuiz() {
  quizForm.querySelectorAll("input").forEach(input => input.disabled = true);
}

// ✅ Event listeners
submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  calculateScore();
  disableQuiz();
});

resetBtn.addEventListener("click", () => {
  totalTime = 120;
  clearInterval(timerInterval);
  resultsDiv.textContent = "";
  renderQuiz();
  startTimer();
});

// ✅ Initial render
renderQuiz();
startTimer();
