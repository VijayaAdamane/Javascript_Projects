import { data } from "./quiz.js";

const queNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const answerOptions = document.getElementById('answer-options');
const nextBtn = document.getElementById('next-btn');
const scoreText = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');

let currentQuestion = 9;
let score = 0;
let answered = false

const showQuestion = () => {
    if(currentQuestion < data.length){
    answered = false;
    const question = data[currentQuestion];
    queNumber.innerText = `${currentQuestion + 1}/${data.length}`
    questionText.innerText = question.question;

    answerOptions.innerHTML = '';
    answerOptions.classList.remove('answered');
    nextBtn.disabled = true; // Prevent skipping without answering

    question.options.forEach(opt => {
        const li = document.createElement('li');
        li.innerText = opt;

        li.addEventListener('click', () => {

            if (answered) return;

            answered = true;
            answerOptions.classList.add('answered');
            li.classList.add('selected');

            if (opt === question.correctAnswer) {
                score++;
                li.classList.add('correct');
            } else {
                li.classList.add('incorrect');

                const allOptions = answerOptions.querySelectorAll('li');
                allOptions.forEach(item => {
                    if (item.innerText === question.correctAnswer) {
                        item.classList.add('correct');
                    }
                });
            }
            nextBtn.disabled = false;
        });

        answerOptions.appendChild(li);

    });
}
};

nextBtn.innerText = currentQuestion + 1 === data.length
    ? 'Submit Exam'
    : 'Next Question';

nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < data.length) {
        showQuestion();
    } else {
        queNumber.innerHTML = ''
        questionText.innerText = "Quiz Completed!";
        answerOptions.innerHTML = '';
        nextBtn.style.display = 'none';
        scoreText.innerText = `Your Score: ${score}/${data.length}`;
        restartBtn.style.display = 'block'
    }
});

restartBtn.addEventListener('click', () => {
    currentQuestion = 0
    score = 0;
    answered = false;

});

showQuestion();
