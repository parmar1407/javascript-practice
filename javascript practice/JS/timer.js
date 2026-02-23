
let time = 60;

function startTimer() {
    document.getElementById("timer").innerHTML = time + " seconds";

    time--;

    if (time >= 0) {
        setTimeout(startTimer, 1000);
    } else {
        document.getElementById("timer").innerHTML = "Time's up!";
    }
}

startTimer();