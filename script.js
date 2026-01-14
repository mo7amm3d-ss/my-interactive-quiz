const questions = [
    { question: "ما هي عاصمة فلسطين؟", answers: ["القدس", "يافا", "حيفا"], correct: "القدس" },
    { question: "ما هو أسرع حيوان بري؟", answers: ["الأسد", "الفهد", "الغزال"], correct: "الفهد" }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');

function startQuiz() {
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(q) {
    questionElement.innerText = q.question;
    answerButtonsElement.innerHTML = '';
    q.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.onclick = () => selectAnswer(answer, q.correct);
        answerButtonsElement.appendChild(button);
    });
}

function selectAnswer(selected, correct) {
    if (selected === correct) score++;
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion(questions[currentQuestionIndex]);
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('quiz').classList.add('hide');
    document.getElementById('result-container').classList.remove('hide');
    document.getElementById('score').innerText = `${score} من ${questions.length}`;
}

startQuiz();
