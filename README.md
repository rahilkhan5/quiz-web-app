# Quiz Web Application

A responsive Quiz Web Application built for the **CraftClash Tech Web Development Internship** (Project WD-001, December 2026 Cohort).

**Live Demo:** https://rahilkhan5.github.io/quiz-web-app/

## Features

- Start screen with quiz title, instructions and a Start Quiz button
- 10 multiple-choice questions, one question at a time, four options each
- Answer selection with Previous / Next navigation and a question-number navigator
- Progress indicator ("Question 3 of 10") with a progress bar
- 5-minute countdown timer that automatically finishes the quiz at zero
- Accurate scoring for correct, incorrect and unanswered questions
- Results screen with total questions, correct / incorrect / unanswered counts, score percentage, time taken and a full answer summary
- Restart Quiz that resets the timer, answers, question index and score
- Responsive layout for desktop, tablet and mobile (Flexbox and CSS Grid)
- Dark mode toggle and keyboard-accessible controls

## Technologies

- **HTML5** — semantic structure of the Start, Quiz and Results screens
- **CSS3** — styling, responsive layouts, visual states and transitions
- **Vanilla JavaScript** — quiz flow, answer selection, timer, scoring, results and restart logic
- **Git & GitHub** — version control and project repository
- **Deployment** — GitHub Pages / Netlify / Vercel (static hosting)

## Project Structure

```
quiz-web-app/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
└── README.md
```

## How to Run

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Open the project folder.
3. Open `index.html` in any modern browser — no build step or server is required.
   Optionally, use the VS Code **Live Server** extension for local development.

## How to Use

1. Enter your name (optional) and click **Start Quiz**.
2. Select one answer per question; use **Previous**, **Next** or the numbered buttons to move between questions.
3. Watch the countdown timer — the quiz submits automatically when time runs out.
4. Click **Submit Quiz** on the last question to see your score, percentage and answer summary.
5. Click **Restart Quiz** to try again.

## Screenshots

### Start Screen
![Start Screen](assets/images/start-screen.png)

### Quiz Screen
![Quiz Screen](assets/images/quiz-screen.png)

### Results Screen
![Results Screen](assets/images/results-screen.png)

## Author

Rahil Khan — Web Development Intern, CraftClash Tech (December 2026 Cohort)
