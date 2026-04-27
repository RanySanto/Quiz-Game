const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener('click', startQuiz)
function startQuiz(){
    progressBar.style.width = 0
    currentQuestionIndex = 0
    score = 0
    scoreSpan.textContent = score
    currentQuestionSpan.textContent = currentQuestionIndex + 1
    startScreen.classList.remove('active')
    quizScreen.classList.add('active')
    renderQuestions()
    addListeners()
}

restartButton.addEventListener('click', restartQuiz)
function restartQuiz(){
    currentQuestionIndex = 0
    score = 0
    resultScreen.classList.remove('active')
    startScreen.classList.add('active')
}

// functions
function renderQuestions(){
    if(currentQuestionIndex < quizQuestions.length){
    questionText.textContent = quizQuestions[currentQuestionIndex].question
        for (i=0; i < quizQuestions[currentQuestionIndex].answers.length; i++)
            {
            createQuestions(i)
        }
}   else {
    quizScreen.classList.remove('active')
    resultScreen.classList.add('active')
    finalScoreSpan.textContent = score
    maxScoreSpan.textContent = quizQuestions.length
    if(score === 0){
        resultMessage.textContent = 'Try harder'
    } else if (score === 5) {
        resultMessage.textContent = 'Congratulations, you nailed it !'
    } else {
        resultMessage.textContent = 'Keep trying'
    }
    
}
}


function createQuestions(i){
    let btnAnswer = document.createElement('btn')
    btnAnswer.classList.add('answers-btn')
    btnAnswer.id = `answer${i}`
    btnAnswer.textContent = quizQuestions[currentQuestionIndex].answers[i].text
    answersContainer.appendChild(btnAnswer)
}

function addListeners(){
    if(currentQuestionIndex < quizQuestions.length){
        answer0.addEventListener('click', ()=>{checkAnswer(0, answer0)})
        answer1.addEventListener('click', ()=>{checkAnswer(1, answer1)})
        answer2.addEventListener('click', ()=>{checkAnswer(2, answer2)})
        answer3.addEventListener('click', ()=>{checkAnswer(3, answer3)})
    } else {}
}


function checkAnswer(i, answer){
    if (quizQuestions[currentQuestionIndex].answers[i].correct){
        answer.classList.add('correct')
        score += 1 
        setTimeout('resetQuestions()', 3000)
        advanceBar()
    } else {
        answer.classList.add('incorrect')
        setTimeout('resetQuestions()', 3000)
        advanceBar()
    }
}

function resetQuestions(){
    currentQuestionIndex += 1
    currentQuestionSpan.textContent = currentQuestionIndex + 1
    scoreSpan.textContent = score
    answersContainer.innerHTML = ''
    renderQuestions()
    addListeners()
}

function advanceBar() {
    let barProgress = ((currentQuestionIndex + 1) * 100)/quizQuestions.length
    console.log(barProgress)
    progressBar.style.width = `${barProgress}%`
}
