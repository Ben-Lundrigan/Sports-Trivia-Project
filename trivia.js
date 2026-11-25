// Questions
const questions = [
    // Q1
    {
        question : "How many players from each team are on the court during a basketball game?",
        answers : ["4", "5", "11", "6"],
        correct : 1,
        category : "Basketball"
    },

    // Q2
    {
        question : "How many periods are in a standard NHL game?",
        answers : ["3", "2", "1", "4"],
        correct : 0,
        category : "Hockey"
    },
    
    // Q3
    {
        question : "Which NBA player is known as King James?",
        answers : ["Michael Jordan", "LeBron James", "Stephen Curry", "Kobe Bryant"],
        correct : 1,
        category : "Basketball"
    },
    
    // Q4
    {
        question : "How many points is a touchdown worth in American football, before the conversion?",
        answers : ["3", "7", "6", "5"],
        correct : 2,
        category : "Football"
    },

    // Q5
    {
        question : "How many strikes result in a strikeout in baseball?",
        answers : ["3", "4", "5", "2"],
        correct : 0,
        category : "Baseball"
    },

    // Q6
    {
        question : "What is the official distance of a marathon?",
        answers : ["21.1 km", "40 km", "42.195 km", "45 km"],
        correct : 2,
        category : "Running"
    },

    // Q7
    {
        question : "Who is known as The Great One in hockey?",
        answers : ["Sidney Crosby", "Mario Lemieux", "Bobby Orr", "Wayne Gretzky"],
        correct : 3,
        category : "Hockey"
    },

    // Q8
    {
        question : "Which NBA team did Michael Jordan win six championships with?",
        answers : ["Los Angeles Lakers", "Chicago Bulls", "Boston Celtics", "Miami Heat"],
        correct : 1,
        category : "Basketball"
    },

    // Q9
    {
        question : "Which NHL team has won the most Stanley Cups?",
        answers : ["Toronto Maple Leafs", "Boston Bruins", "Montreal Canadiens", "Detroit Red Wings"],
        correct : 2,
        category : "Hockey"
    },

    // Q10
    {
        question : "What is one stroke under par called in golf?",
        answers : ["Eagle", "Bogey", "Birdie", "Albatross"],
        correct : 2,
        category : "Golf"
    },

    // Q11
    {
        question : "How many players are on the field for each team in a standard soccer match?",
        answers : ["9", "10", "11", "12"],
        correct : 2,
        category : "Soccer"
    },

    // Q12
    {
        question : "Which NFL team won the first Super Bowl?",
        answers : ["Green Bay Packers", "Kansas City Chiefs", "Dallas Cowboys", "Pittsburgh Steelers"],
        correct : 0,
        category : "Football"
    },

    // Q13
    {
        question : "Which NBA player scored 100 points in a single game?",
        answers : ["Michael Jordan", "Kobe Bryant", "Wilt Chamberlain", "LeBron James"],
        correct : 2,
        category : "Basketball"
    },

    // Q14
    {
        question : "How many yards must an NFL team gain to earn a new set of downs?",
        answers : ["5 yards", "10 yards", "15 yards", "20 yards"],
        correct : 1,
        category : "Football"
    },

    // Q15
    {
        question : "Who was the first person to run a marathon in under 2 hours under special, non-record-eligible conditions?",
        answers : ["Eliud Kipchoge", "Kenenisa Bekele", "Kelvin Kiptum", "Mo Farah"],
        correct : 0,
        category : "Running"
    }
];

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

// Randomly picking 10 out of 15 questions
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

// List of 10 random questions
const quizQuestions = questionsCopy.slice(0, 10);

let score = 0;
let selectedAnswer = null;
let currentQuestionIndex = 0;

// Declaring elements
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

// Start button click listener
startButton.addEventListener("click", () => {
    startScreen.hidden = true;
    quizScreen.hidden = false;
    addQuestionScreen.hidden = true;

    displayQuestion();
});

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
    }

    else {
        quizScreen.hidden = true;
        resultsScreen.hidden = false;
        finalScore.textContent = `You answered ${score} / ${quizQuestions.length} questions correctly!`;
    }
});