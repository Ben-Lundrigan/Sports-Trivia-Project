// Game Variables
let score = 0;
let selectedAnswer = null;
let currentQuestionIndex = 0;

// Stores 10 random questions
let quizQuestions = [];

// HTML Elements
const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const addQuestionScreen = document.getElementById("add-question-screen");
const resultsScreen = document.getElementById("results-screen");

const finalScore = document.getElementById("final-score");

const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const questionNumber = document.getElementById("question-number");

// Functions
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
};

// Event Listeners
// Start Button
startButton.addEventListener("click", () => {
    startScreen.hidden = true;
    quizScreen.hidden = false;
    addQuestionScreen.hidden = true;

    quizQuestions = selectRandomQuestions();
    displayQuestion();
});

// Next Button
nextButton.addEventListener("click", () => {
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
        quizScreen.hidden = true;
        resultsScreen.hidden = false;
        finalScore.textContent = `You answered ${score} / ${quizQuestions.length} questions correctly!`;
    }
});