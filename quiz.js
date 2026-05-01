const questions = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "OS"],
        answer: 1
    },
    {
        question: "What is CSS used for?",
        options: ["Structure", "Styling", "Logic", "Database"],
        answer: 1
    },
    {
        question: "Which is JavaScript?",
        options: ["Language", "Browser", "OS", "Editor"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    let q = questions[currentQuestion];
    document.getElementById("question").innerText = q.question;

    let options = document.querySelectorAll(".option");
    options.forEach((btn, index) => {
        btn.innerText = q.options[index];
        btn.style.background = "white";
    });
}

function selectAnswer(index) {
    let correct = questions[currentQuestion].answer;
    let buttons = document.querySelectorAll(".option");

    if (index === correct) {
        score++;
        buttons[index].style.background = "green";
    } else {
        buttons[index].style.background = "red";
        buttons[correct].style.background = "green";
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").classList.remove("hidden");
    document.getElementById("score").innerText = score + "/" + questions.length;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("quiz").style.display = "block";
    document.getElementById("result").classList.add("hidden");
    loadQuestion();
}

loadQuestion();