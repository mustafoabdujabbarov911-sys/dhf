let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
document.getElementById("highScore").textContent = highScore;

let time = 30;
let timer = null;

const timerEl = document.getElementById("timer");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const modal = document.getElementById("modal");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

let a, b;

function newQuestion() {
    a = Math.floor(Math.random() * 20) + 1;
    b = Math.floor(Math.random() * 20) + 1;

    questionEl.textContent = `${a} − ${b} =`;
}

function startTimer() {
    timer = setInterval(() => {
        time--;
        timerEl.textContent = `00:${time < 10 ? "0" + time : time}`;

        if (time <= 0) {
            clearInterval(timer);
            showEnd();
        }
    }, 1000);
}

function showEnd() {
    modal.style.display = "flex";
    finalScore.textContent = score;

    if (score > highScore) {
        localStorage.setItem("highScore", score);
    }
}

answerEl.addEventListener("input", () => {
    if (Number(answerEl.value) === a - b) {
        score++;
        document.getElementById("score").textContent = score;
        answerEl.value = "";
        newQuestion();
    }
});

restartBtn.addEventListener("click", () => {
    modal.style.display = "none";
    score = 0;
    time = 30;
    document.getElementById("score").textContent = "0";
    timerEl.textContent = "00:30";
    answerEl.disabled = false;
    newQuestion();
    startTimer();
});

newQuestion();
startTimer();
