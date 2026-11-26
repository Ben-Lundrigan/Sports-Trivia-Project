// Game Variables
let score = 0;
let selectedAnswer = null;
let currentQuestionIndex = 0;

// Stores 10 random questions
let quizQuestions = [];

// HTML Elements
const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const playAgainButton = document.getElementById("play-again-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const addQuestionScreen = document.getElementById("add-question-screen");
const resultsScreen = document.getElementById("results-screen");

const finalScore = document.getElementById("final-score");

const questionText = document.getElementById("question-text");
const questionNumber = document.getElementById("question-number");
const answerOptions = document.getElementById("answer-options");

function selectRandomQuestions () {
    const questionsCopy = [...questions];
    let currentPosition = questionsCopy.length - 1;

    while (currentPosition > 0) {
        const randomIndex = Math.floor(Math.random() * (currentPosition + 1));

        const originalQuestion = questionsCopy[currentPosition];
        const randomQuestion = questionsCopy[randomIndex];

        questionsCopy[currentPosition] = randomQuestion;
        questionsCopy[randomIndex] = originalQuestion;

        currentPosition -= 1;
    }
    return questionsCopy.slice(0, 10);
}

function displayQuestion () {
    const currentQuestion = quizQuestions[currentQuestionIndex];

    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    questionText.textContent = currentQuestion.question;

    answerOptions.replaceChildren();

    currentQuestion.answers.forEach((answer, index) => {
        const answerButton = document.createElement("button");
        answerButton.textContent = answer;
        answerOptions.appendChild(answerButton);

        answerButton.addEventListener("click", () => {
            const selected = answerOptions.querySelector(".selected");

            if (selected) {
                selected.classList.remove("selected");
            }

            answerButton.classList.add("selected");
            selectedAnswer = index;
        });
    });
}

function displayResults () {
    quizScreen.hidden = true;
    resultsScreen.hidden = false;
    finalScore.textContent = `You answered ${score} / ${quizQuestions.length} questions correctly!`;
}

function startGame () {
    score = 0;
    selectedAnswer = null;
    currentQuestionIndex = 0;

    quizQuestions = selectRandomQuestions();

    startScreen.hidden = true;
    addQuestionScreen.hidden = true;
    resultsScreen.hidden = true;
    quizScreen.hidden = false;

    displayQuestion();
}

function nextQuestion () {
    if (selectedAnswer === null) {
        return;
    }

    if (selectedAnswer === quizQuestions[currentQuestionIndex].correct) {
        score += 1;
    }

    currentQuestionIndex += 1;
    selectedAnswer = null;

    if (currentQuestionIndex < quizQuestions.length) {
        displayQuestion();
    } else {
        displayResults();
    }
}

// Start Button
startButton.addEventListener("click", startGame);

// Play Again Button
playAgainButton.addEventListener("click", startGame);

// Next Button
nextButton.addEventListener("click", nextQuestion);