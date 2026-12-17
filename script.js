const questions = [
    {
        id: 1,
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Language",
            "Hyper Tool Language",
            "None of these"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        id: 2,
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "CSS"
    },
    {
        id: 3,
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["let", "print", "echo", "int"],
        answer: "let"
    },
    {
        id: 4,
        question: "Which symbol is used for ID in CSS?",
        options: [".", "#", "@", "$"],
        answer: "#"
    },
    {
        id: 5,
        question: "What is 10 + 20?",
        options: ["10", "20", "30", "40"],
        answer: "30"
    }
];

let currentQus = 0;

const displayQuestion = document.getElementById('question');
const answers = document.getElementById('answers');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const questionNumber = document.getElementById('questionNumber');

const nextQuestion = () => {

    if (currentQus > 0 && !questions[currentQus - 1].yourans) {
        alert("Please select an answer");
        return;
    }

    displayQuestion.textContent = questions[currentQus].question;

    const optionArr = questions[currentQus].options;

    answers.innerHTML = '';

    optionArr.forEach((option) => {

        answers.innerHTML += `
            <label class="answer-option">
                <input type="radio" name="answer"
                data-index="${currentQus}" value="${option}">
                ${option}
            </label>
        `;
    });

    const optionInputs = document.querySelectorAll('input[name="answer"]');

    optionInputs.forEach((input) => {

        input.addEventListener('change', function () {

            questions[this.dataset.index].yourans = this.value;

        });

    });

    currentQus++;

    questionNumber.textContent = "Question " + currentQus;

    progressText.textContent = currentQus + " / " + questions.length;

    progressBar.style.width = (currentQus / questions.length) * 100 + "%";

    if (currentQus == questions.length) {

        nextBtn.style.display = "none";
        submitBtn.style.display = "inline-block";

    }

};

nextQuestion();

const resultModal = document.getElementById('resultModal');
const totalQuestions = document.getElementById('totalQuestions');
const correctAnswers = document.getElementById('correctAnswers');
const wrongAnswers = document.getElementById('wrongAnswers');
const percentage = document.getElementById('percentage');
const message = document.getElementById('resultMessage');

const quizResult = () => {

    if (!questions[currentQus - 1].yourans) {
        alert("Please select an answer");
        return;
    }

    let finalResult = questions.reduce((result, val) => {

        if (val.answer == val.yourans) {
            result++;
        }

        return result;

    }, 0);

    totalQuestions.textContent = questions.length;

    correctAnswers.textContent = finalResult;

    wrongAnswers.textContent = questions.length - finalResult;

    percentage.textContent = (finalResult / questions.length) * 100 + "%";

  if (finalResult == 5)
{
    message.innerText = "Excellent";
}
else if (finalResult == 4)
{
    message.innerText = "Very Good";
}
else if (finalResult == 3)
{
    message.innerText = "Good";
}
else if (finalResult == 2)
{
    message.innerText = "Keep Learning";
}
else if (finalResult == 1)
{
    message.innerText = "Try Again";
}
else
{
    message.innerText = "Poor";
}

    resultModal.classList.add('show');
    resultModal.style.display = "block";

};