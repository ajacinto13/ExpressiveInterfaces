
function showScreen(screenId) {
    const screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    if (screenId === "screen4") {
        startCountdown();
    }
}


function chooseAnswer(answer) {
    const response = document.getElementById("response");

    if (answer === "Yes") {
        response.textContent = "Are you sure?";
    }
    else if (answer === "No") {
        response.textContent = "At least you're honest.";
    }
    else {
        response.textContent = "Uncertainty is still a choice.";
    }

    setTimeout(function() {
        showScreen("screen3");
    }, 2000);
}


function moveButton() {
    const button = document.getElementById("movingButton");

    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 100 - 50;

    button.style.transform = `translate(${randomX}px, ${randomY}px)`;
}


let timer;

function startCountdown() {
    let timeLeft = 5;

    const countdown = document.getElementById("countdown");
    const waitButton = document.getElementById("waitButton");

    clearInterval(timer);

    countdown.textContent = timeLeft;
    waitButton.disabled = true;

    timer = setInterval(function() {
        timeLeft--;
        countdown.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            countdown.textContent = "TIME'S UP";
            waitButton.disabled = false;
        }
    }, 1000);
}
