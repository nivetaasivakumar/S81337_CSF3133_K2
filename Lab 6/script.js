// 1. Questions Array
const questions = [
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<css>", "<script>", "<style>", "<link>"],
        answer: "<style>"
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: "font-size"
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: ["<js>", "<scripting>", "<javascript>", "<script>"],
        answer: "<script>"
    },
    {
        question: "How do you write 'Hello World' in an alert box?",
        options: [
            "msgBox('Hello World');",
            "alertBox('Hello World');",
            "msg('Hello World');",
            "alert('Hello World');"
        ],
        answer: "alert('Hello World');"
    },
    {
        question: "Which HTML5 semantic tag is used to define navigation links?",
        options: ["<nav>", "<navigation>", "<links>", "<header>"],
        answer: "<nav>"
    }
];

// State variables
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let timerInterval;
const TIME_LIMIT = 15;
let timeLeft = TIME_LIMIT;
let isAnswered = false;

// DOM Elements
const questionCounterEl = document.getElementById("question-counter");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackSectionEl = document.getElementById("feedback-section");
const feedbackTextEl = document.getElementById("feedback-text");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreDisplayEl = document.getElementById("score-display");
const quizSectionEl = document.getElementById("quiz-section");

// 2. shuffleQuestions(): Randomly shuffles the questions
function shuffleQuestions(array) {
    const clonedArray = [...array];
    for (let i = clonedArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [clonedArray[i], clonedArray[j]] = [clonedArray[j], clonedArray[i]];
    }
    return clonedArray;
}

// 3. startTimer(): Sets a countdown timer for answering each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = TIME_LIMIT;
    timerEl.textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

// Handles behavior when timer runs out
function handleTimeOut() {
    if (isAnswered) return;
    isAnswered = true;
    
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    disableOptions();
    highlightCorrectAnswer(currentQuestion.answer);

    feedbackSectionEl.classList.remove("hidden", "correct-feedback");
    feedbackSectionEl.classList.add("incorrect-feedback");
    feedbackTextEl.textContent = `Time's up! The correct answer was: ${currentQuestion.answer}`;

    submitBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

// 4. displayQuestion(): Displays the current question and answer options
function displayQuestion() {
    isAnswered = false;
    selectedOption = null;
    
    // Reset UI states
    feedbackSectionEl.classList.add("hidden");
    submitBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");
    optionsContainerEl.innerHTML = "";

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    questionTextEl.textContent = currentQuestion.question;

    // Create option buttons
    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(button, option));
        optionsContainerEl.appendChild(button);
    });
}

// Helper to handle option selection
function selectOption(buttonEl, optionValue) {
    if (isAnswered) return;

    // Remove 'selected' class from all buttons
    const allButtons = optionsContainerEl.querySelectorAll(".option-btn");
    allButtons.forEach(btn => btn.classList.remove("selected"));

    // Highlight clicked button
    buttonEl.classList.add("selected");
    selectedOption = optionValue;
}

// 5. checkAnswer(): Checks whether the selected answer is correct and updates score
function checkAnswer() {
    if (!selectedOption) {
        alert("Please select an answer before submitting!");
        return;
    }

    if (isAnswered) return;
    isAnswered = true;
    clearInterval(timerInterval);

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.answer;

    disableOptions();

    const allButtons = optionsContainerEl.querySelectorAll(".option-btn");
    allButtons.forEach(btn => {
        if (btn.textContent === currentQuestion.answer) {
            btn.classList.add("correct");
        } else if (btn.textContent === selectedOption && !isCorrect) {
            btn.classList.add("incorrect");
        }
    });

    feedbackSectionEl.classList.remove("hidden", "correct-feedback", "incorrect-feedback");

    if (isCorrect) {
        score++;
        scoreDisplayEl.textContent = `Current Score: ${score}`;
        feedbackSectionEl.classList.add("correct-feedback");
        feedbackTextEl.textContent = "Correct! Well done.";
    } else {
        feedbackSectionEl.classList.add("incorrect-feedback");
        feedbackTextEl.textContent = `Incorrect! The correct answer is: ${currentQuestion.answer}`;
    }

    submitBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

function disableOptions() {
    const allButtons = optionsContainerEl.querySelectorAll(".option-btn");
    allButtons.forEach(btn => btn.disabled = true);
}

function highlightCorrectAnswer(correctAnswer) {
    const allButtons = optionsContainerEl.querySelectorAll(".option-btn");
    allButtons.forEach(btn => {
        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });
}

// 6. nextQuestion(): Moves to the next question, resetting the timer and updating score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
        startTimer();
    } else {
        endQuiz();
    }
}

// Displays final results in the footer and UI
function endQuiz() {
    clearInterval(timerInterval);
    quizSectionEl.classList.add("hidden");
    feedbackSectionEl.classList.remove("hidden", "correct-feedback", "incorrect-feedback");
    feedbackSectionEl.classList.add("correct-feedback");
    
    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    feedbackTextEl.textContent = `Quiz Completed! You scored ${score} out of ${shuffledQuestions.length} (${percentage}%).`;
    
    scoreDisplayEl.textContent = `Final Score: ${score} / ${shuffledQuestions.length}`;
    
    submitBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
    restartBtn.classList.remove("hidden");
}

// 7. startQuiz(): Starts the quiz by shuffling questions, displaying first question, and starting timer
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplayEl.textContent = `Current Score: 0`;
    
    quizSectionEl.classList.remove("hidden");
    restartBtn.classList.add("hidden");
    
    shuffledQuestions = shuffleQuestions(questions);
    displayQuestion();
    startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize quiz on page load
startQuiz();