const questions = [
    {
        question: " સાચી સમજણ મુજબ આ જગત કોણ ચલાવે છે?",
        answers: [
            { text: "પ્રકૃતિ", correct: false },
            { text: "સમય", correct: false },
            { text: " કર્મ", correct: false },
             { text: "ભગવાન", correct: true }
        ]
    },
    {
        question: "ભગવાન કોના હૃદયમાં અખંડ નિવાસ કરે છેc?",
        answers: [
            { text: "જે માત્ર પૂજા કરે છે", correct: false },
            { text: "જે પાસે ધન વધારે હોય", correct: false },
            { text: "જેની સાચી સમજણ હોય", correct: true },
            { text: "જે તપ કરે છે", correct: false }
        ]
    },
    {
        question: " નીચેમાંથી કયો ભાવ સાચા ભક્તનો નથી?",
        answers: [
            { text: "સમભાવ", correct: false },
            { text: "ક્ષમા", correct: false },
            { text: "ગર્વ", correct: true },
            { text: "વૈરાગ્ય", correct: false }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

// UI Elements
const loginPage = document.getElementById('login-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');
const timerDisplay = document.getElementById('timer');

function startQuiz() {
    const user = document.getElementById('username').value;
    if (user === "") return alert("Please enter a name!");
    
    loginPage.classList.add('hidden');
    quizPage.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    resetState();
    timeLeft = 10;
    timerDisplay.innerText = `Time: ${timeLeft}`;
    startTimer();
    
    let currentQuestion = questions[currentQuestionIndex];
    document.getElementById('question-number').innerText = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    questionText.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('button', 'answer-btn');
        button.addEventListener('click', () => selectAnswer(answer));
        answerButtons.appendChild(button);
    });
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = `Time: ${timeLeft}`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            // Time's up, move to next question or end quiz
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                showQuestion();
            } else {
                showScore();
            }
        }
    }, 1000);
}

function resetState() {
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(answer) {
    clearInterval(timer);
    
    if (answer.correct) {
        score++;
        correctSound.play();
    } else {
        wrongSound.play();
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    quizPage.classList.add('hidden');
    resultPage.classList.remove('hidden');
    document.getElementById('final-score').innerText = `You scored ${score} out of ${questions.length}!`;
}