"use strict";

/* Quiz Web Application - CraftClash Tech Project WD-001 */

const questions = [
  { category: "HTML", question: "Which HTML element is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
  { category: "HTML", question: "Which element represents the main content of a web page?",
    options: ["<section>", "<div>", "<main>", "<article>"], answer: 2 },
  { category: "CSS", question: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "font-size", "size"], answer: 2 },
  { category: "CSS", question: "Which layout system is designed for two-dimensional layouts?",
    options: ["Float", "CSS Grid", "Position", "Table"], answer: 1 },
  { category: "JavaScript", question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"], answer: 2 },
  { category: "JavaScript", question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Method", "Digital Output Mode", "Document Order Model"], answer: 0 },
  { category: "JavaScript", question: "Which method adds an element to the end of an array?",
    options: ["pop()", "shift()", "push()", "slice()"], answer: 2 },
  { category: "Web Basics", question: "Which protocol is used for secure web communication?",
    options: ["FTP", "HTTPS", "SMTP", "SSH"], answer: 1 },
  { category: "Responsive Design", question: "Which CSS feature applies styles based on screen size?",
    options: ["Media queries", "Animations", "Variables", "Selectors"], answer: 0 },
  { category: "Git & GitHub", question: "Which command uploads local commits to a remote repository?",
    options: ["git pull", "git push", "git clone", "git status"], answer: 1 }
];

const TOTAL_TIME = 5 * 60; // 5 minutes, in seconds

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timeLeft = TOTAL_TIME;
let timerId = null;
let startTime = null;

const $ = (id) => document.getElementById(id);
const startScreen = $("startScreen"), quizScreen = $("quizScreen"), resultScreen = $("resultScreen");

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((s) => { s.hidden = s !== screen; });
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = seconds % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function startQuiz() {
  currentQuestion = 0;
  userAnswers = new Array(questions.length).fill(null);
  timeLeft = TOTAL_TIME;
  startTime = Date.now();
  showScreen(quizScreen);
  renderQuestion();
  updateTimer();
  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) finishQuiz();
  }, 1000);
}

function updateTimer() {
  const timer = $("timer");
  timer.textContent = formatTime(Math.max(timeLeft, 0));
  timer.classList.toggle("warning", timeLeft <= 60);
}

function renderQuestion() {
  const q = questions[currentQuestion];
  $("progressText").textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  $("progressFill").style.width = ((currentQuestion + 1) / questions.length * 100) + "%";
  $("categoryText").textContent = q.category;
  $("questionText").textContent = q.question;
  $("feedback").textContent = userAnswers[currentQuestion] === null
    ? "Select one answer to continue." : "Answer saved. You can change it before submitting.";

  const optionsBox = $("options");
  optionsBox.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option" + (userAnswers[currentQuestion] === index ? " selected" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", userAnswers[currentQuestion] === index ? "true" : "false");
    btn.innerHTML = `<span class="letter">${"ABCD"[index]}</span><span></span>`;
    btn.lastElementChild.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsBox.appendChild(btn);
  });

  $("prevBtn").disabled = currentQuestion === 0;
  $("nextBtn").hidden = currentQuestion === questions.length - 1;
  $("submitBtn").hidden = currentQuestion !== questions.length - 1;
  renderQuestionNav();
}

function renderQuestionNav() {
  const nav = $("questionNav");
  nav.innerHTML = "";
  questions.forEach((_, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = index + 1;
    btn.setAttribute("aria-label", "Go to question " + (index + 1));
    if (index === currentQuestion) btn.classList.add("current");
    if (userAnswers[index] !== null) btn.classList.add("answered");
    btn.addEventListener("click", () => { currentQuestion = index; renderQuestion(); });
    nav.appendChild(btn);
  });
}

function selectAnswer(index) {
  userAnswers[currentQuestion] = index;
  renderQuestion();
}

function finishQuiz() {
  clearInterval(timerId);
  let correct = 0, incorrect = 0, unanswered = 0;
  const summary = $("summaryList");
  summary.innerHTML = "";

  questions.forEach((q, index) => {
    const chosen = userAnswers[index];
    const li = document.createElement("li");
    let status, className;
    if (chosen === null) { unanswered++; status = "Unanswered"; className = "wrong"; }
    else if (chosen === q.answer) { correct++; status = "Correct"; className = "correct"; }
    else { incorrect++; status = "Incorrect"; className = "wrong"; }

    const title = document.createElement("strong");
    title.textContent = q.question;
    const detail = document.createElement("div");
    detail.innerHTML = `<span class="${className}">${status}</span><br>` +
      `Your answer: ${chosen === null ? "No answer" : escapeHtml(q.options[chosen])}<br>` +
      `Correct answer: ${escapeHtml(q.options[q.answer])}`;
    li.append(title, detail);
    summary.appendChild(li);
  });

  const percent = Math.round(correct / questions.length * 100);
  const name = $("playerName").value.trim();
  $("resultMessage").textContent =
    (name ? name + ", " : "") +
    (percent >= 80 ? "excellent work! You have a strong grip on web development basics."
      : percent >= 50 ? "good effort! A little more practice will make it even better."
      : "keep practicing. Review the answer summary below and try again.");
  $("scorePercent").textContent = percent + "%";
  $("totalQuestions").textContent = questions.length;
  $("correctCount").textContent = correct;
  $("incorrectCount").textContent = incorrect;
  $("unansweredCount").textContent = unanswered;
  const elapsed = Math.min(TOTAL_TIME, Math.round((Date.now() - startTime) / 1000));
  $("timeTaken").textContent = formatTime(elapsed);
  showScreen(resultScreen);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

$("startBtn").addEventListener("click", startQuiz);
$("restartBtn").addEventListener("click", startQuiz);
$("prevBtn").addEventListener("click", () => {
  if (currentQuestion > 0) { currentQuestion--; renderQuestion(); }
});
$("nextBtn").addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) { currentQuestion++; renderQuestion(); }
});
$("submitBtn").addEventListener("click", finishQuiz);
$("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  $("themeToggle").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
