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
const questionCategory = document.getElementById("question-category");
const questionImage = document.getElementById("question-image");
const answerOptions = document.getElementById("answer-options");

const addQuestionForm = document.getElementById("add-question-form");
const formMessage = document.getElementById("form-message");

function selectRandomQuestions () {
    const userAddedQuestions = JSON.parse(localStorage.getItem("userAddedQuestions")) || [];

    const questionsCopy = [...questions, ...userAddedQuestions];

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
    let imagePath = "images/sports.webp";

    if (currentQuestion.category === "Basketball") {
        imagePath = "images/basketball.jpg";
    }
    else if (currentQuestion.category === "Baseball") {
        imagePath = "images/baseball.jpg";
    }
    else if (currentQuestion.category === "Football") {
        imagePath = "images/football.webp";
    }
    else if (currentQuestion.category === "Hockey") {
        imagePath = "images/hockey.jpg";
    }
    else if (currentQuestion.category === "Running") {
        imagePath = "images/running.jpg";
    }
    else if (currentQuestion.category === "Golf") {
        imagePath = "images/golf.jpg";
    }
    else if (currentQuestion.category === "Soccer") {
        imagePath = "images/soccer.jpg";
    }

    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    questionText.textContent = currentQuestion.question;
    questionCategory.textContent = currentQuestion.category || "General Sports";
    questionImage.src = imagePath;
    questionImage.alt = `${questionCategory.textContent} image`;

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

function addQuestion (event) {
    event.preventDefault();

    const newQuestion = document.getElementById("new-question").value.trim();
    const answer1 = document.getElementById("answer-1").value.trim();
    const answer2 = document.getElementById("answer-2").value.trim();
    const answer3 = document.getElementById("answer-3").value.trim();
    const answer4 = document.getElementById("answer-4").value.trim();

    const correctAnswerValue = document.getElementById("correct-answer").value;
    const correctAnswer = Number(correctAnswerValue);

    const isValid = validateQuestion(newQuestion, answer1, answer2, answer3, answer4, correctAnswerValue, correctAnswer);

    if (!isValid) {
        return;
    }

    const addedQuestion = {
        question : newQuestion,
        answers : [answer1, answer2, answer3, answer4],
        correct : correctAnswer
    };

    saveQuestion(addedQuestion);

    formMessage.className = "success";
    formMessage.textContent = "Your question has been added successfully!";
    addQuestionForm.reset();

    addQuestionForm.querySelectorAll(".field-error").forEach((error) => {
        error.textContent = "";
    });

    addQuestionForm.querySelectorAll(".input-error").forEach((input) => {
        input.classList.remove("input-error");
    });
}

function validateQuestion (newQuestion, answer1, answer2, answer3, answer4, correctAnswerValue, correctAnswer) {
    let isValid = true;

    // Error Elements
    const questionError = document.getElementById("question-error");
    const answer1Error = document.getElementById("answer-1-error");
    const answer2Error = document.getElementById("answer-2-error");
    const answer3Error = document.getElementById("answer-3-error");
    const answer4Error = document.getElementById("answer-4-error");
    const correctAnswerError = document.getElementById("correct-answer-error");

    questionError.textContent = "";
    if (!newQuestion) {
        questionError.textContent = "Please enter a question.";
        document.getElementById("new-question").classList.add("input-error");
        isValid = false;
    } else {
        document.getElementById("new-question").classList.remove("input-error");
    }

    answer1Error.textContent = "";
    if (!answer1) {
        answer1Error.textContent = "Please enter a value for Answer 1.";
        document.getElementById("answer-1").classList.add("input-error");
        isValid = false;
    } else {
        document.getElementById("answer-1").classList.remove("input-error");
    }

    answer2Error.textContent = "";
    if (!answer2) {
        answer2Error.textContent = "Please enter a value for Answer 2.";
        document.getElementById("answer-2").classList.add("input-error");
        isValid = false;
    } else {
        document.getElementById("answer-2").classList.remove("input-error");
    }

    answer3Error.textContent = "";
    if (!answer3) {
        answer3Error.textContent = "Please enter a value for Answer 3.";
        document.getElementById("answer-3").classList.add("input-error");
        isValid = false;
    } else {
        document.getElementById("answer-3").classList.remove("input-error");
    }

    answer4Error.textContent = "";
    if (!answer4) {
        answer4Error.textContent = "Please enter a value for Answer 4.";
        document.getElementById("answer-4").classList.add("input-error");
        isValid = false;
    } else {
        document.getElementById("answer-4").classList.remove("input-error");
    }

    correctAnswerError.textContent = "";
    if (correctAnswerValue === "") {
        correctAnswerError.textContent = "Please pick the correct answer to your question.";
        document.getElementById("correct-answer").classList.add("input-error");
        isValid = false;
    } else {
        document.getElementById("correct-answer").classList.remove("input-error");
    }

    if (!isValid) {
        formMessage.textContent = "Please correct the highlighted fields.";
        formMessage.className = "error";
    }
    return isValid;
}

function saveQuestion (addedQuestion) {
    const userAddedQuestions = JSON.parse(localStorage.getItem("userAddedQuestions")) || [];

    userAddedQuestions.push(addedQuestion);

    localStorage.setItem("userAddedQuestions", JSON.stringify(userAddedQuestions));
}

// Start Button
startButton.addEventListener("click", startGame);

// Play Again Button
playAgainButton.addEventListener("click", startGame);

// Next Button
nextButton.addEventListener("click", nextQuestion);

// Add Question Form
addQuestionForm.addEventListener("submit", addQuestion);