
const questions = [
    {
        questions: "1. HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Language",
            "Hyper Tool Language",
            "None of these"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        questions: "2. Which language is used for styling?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "CSS"
    },
    {
        questions: "3. Which keyword is used to declare a variable in JavaScript?",
        options: ["let", "print", "echo", "int"],
        answer: "let"
    },
    {
        questions: "4. Which symbol is used for ID in CSS?",
        options: [".", "#", "@", "$"],
        answer: "#"
    },
    {
        questions: "5. What is 10 + 20?",
        options: ["10", "20", "30", "40"],
        answer: "30"
    }
];

let currentQus = 0;

const displayQuestion = document.getElementById('question');
const answers = document.getElementById('answers');
const message = document.getElementById('message');

const nextQuestion = () => {

    if (currentQus == questions.length) {
        return quizResult();
    }

    displayQuestion.textContent = questions[currentQus].questions;

    const optionArr = questions[currentQus].options;

    answers.innerHTML = '';

    optionArr.forEach((option) => {
        answers.innerHTML += `
            <label class="d-block mb-2">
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

    if (currentQus < questions.length) {
        currentQus++;
    }
};

const resultModal = document.getElementById('resultModal');
const totalQuestions = document.getElementById('totalQuestions');
const correctAnswers = document.getElementById('correctAnswers');
const wrongAnswers = document.getElementById('wrongAnswers');
const percentage = document.getElementById('percentage');

const quizResult = () => {

    let finalResult = 0;

    for (let i = 0; i < questions.length; i++) {

        if (questions[i].answer == questions[i].yourans) {
            finalResult++;
        }
    }

    totalQuestions.textContent = questions.length;
    correctAnswers.textContent = finalResult;
    wrongAnswers.textContent = questions.length - finalResult;
    percentage.textContent = (finalResult / questions.length) * 100 + "%";

    if (finalResult == 5) {
        message.textContent = "Excellent";
    }
    else if (finalResult == 4) {
        message.textContent = "Very Good";
    }
    else if (finalResult == 3) {
        message.textContent = "Good";
    }
    else if (finalResult == 2) {
        message.textContent = "Keep Learning";
    }
    else if (finalResult == 1) {
        message.textContent = "Try Again";
    }
    else {
        message.textContent = "Poor";
    }

    const modal = new bootstrap.Modal(resultModal);
    modal.show();
};




nextQuestion();
