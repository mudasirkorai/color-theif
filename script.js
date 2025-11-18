let colors = ["red", "blue", "green", "yellow", "purple", "grey"];
let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
document.getElementById("highscore").innerText = highScore;

let currentColor = "";
let timer;

function startGame() {
    score = 0;
    document.getElementById("score").innerText = score;
    nextRound();
}

function nextRound() {
    currentColor = colors[Math.floor(Math.random() * colors.length)];

    document.getElementById("color-box").style.background = currentColor;

    clearTimeout(timer);

    timer = setTimeout(() => {
        gameOver();
    }, 1000); // 1 second
}

document.querySelectorAll(".color-btn").forEach(btn => {
    btn.addEventListener("click", function () {

        if (this.dataset.color === currentColor) {
            score++;
            document.getElementById("score").innerText = score;

            if (score > highScore) {
                highScore = score;
                localStorage.setItem("highScore", highScore);
                document.getElementById("highscore").innerText = highScore;
            }

            nextRound();
        } else {
            gameOver();
        }
    });
});

function gameOver() {
    alert("Game Over! Your Score: " + score);
    document.getElementById("color-box").style.background = "#fff";
}

document.getElementById("start-btn").addEventListener("click", startGame);
