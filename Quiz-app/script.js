const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false},
            { text: "Blue whale", correct: true},
            { text: "Elephant", correct: false},
            { text: "Giraffe", correct: false},
        ]
    },

    {
        question: "Which is the smallest country in the world?",
        answers: [
            { text: "Vatican City", correct: true},
            { text: "Bhutan", correct: false},
            { text: "Nepal", correct: false},
            { text: "Giraffe", correct: false},
        ]
    },

    {
        question: "Which is the largest dessert in the world?",
        answers: [
            { text: "Kalahri", correct: false},
            { text: "Gobi", correct: false},
            { text: "Sahara", correct: false},
            { text: "Antarctica", correct: true},
        ]
    },

    {
        question: "Which is the smallest continent in the world?",
        answers: [
            { text: "Asia", correct: false},
            { text: "Australia", correct: true},
            { text: "Arctic", correct: false},
            { text: "Africa", correct: false},
        ]
    },
];

const questionElement = document.getElementById("question"); 
const answerButtons = document.getElementById("answer-buttons"); 
const nextButton = document.getElementById("next-btn"); 

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    resetState();

    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next"
    showQuestion();
}

function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    // Add 1 so numbering starts from 1 instead of 0
    let questionNo = currentQuestionIndex + 1;

    // Display the question text in the page
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

      // Loop through all possible answers
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button)

        // If this answer is correct, mark it secretly using dataset
        if(answer.correct) {
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
     })  
}

function resetState() {

    // Hide the Next button until an answer is chosen
    nextButton.style.display = "none";

    // Remove all previous answer buttons
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// Handle answer selection
function selectAnswer(e) {
    const selectedBtn = e.target;  // button the user clicked
    const isCorrect = selectedBtn.dataset.correct == "true";  //check correctness

    if(isCorrect) {
        selectedBtn.classList.add("correct");
        score++;   // If correct, hightlight in green

    } else {
        selectedBtn.classList.add("incorrect"); // if incorrect, highlight in red
    }

    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct == "true") {
            button.classList.add("correct")
        }
        button.disabled = true; // preents buttons from being clickable after selecting an anwser
    });
    nextButton.style.display = "block";
}
 
function showScore() {

    resetState();   // clear previous question and answers

    questionElement.innerHTML = `You scored ${score} outs of ${questions.length}! `

    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block"

}

function handleNextButton() {
    currentQuestionIndex++;     // move to next question index

    if(currentQuestionIndex < questions.length) {
        // If more questions are available, show next question
        showQuestion();
    } else {
        // If no more questions, show final score
        showScore();
    }
}

nextButton.addEventListener("click", () => {

    if(currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz()
    }
})

startQuiz();


