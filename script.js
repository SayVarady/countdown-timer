const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');

let countdown;
let minutes = 0;
let hours = 0;
let seconds = 0;


startBtn.addEventListener("click", convertToSecond);
resetBtn.addEventListener("click", resetTimer);

function convertToSecond(){
    let hoursToSeconds = (parseInt(hoursInput.value) || 0) * 3600;
    let minutesToSeconds = (parseInt(minutesInput.value) || 0) * 60;
    let totalSeconds = hoursToSeconds + minutesToSeconds  + (parseInt(secondsInput.value) || 0);
    if (isTimeup(totalSeconds)) {
        timerDisplay.textContent = "00:00:00";
        return;
    } else {
        startTimer(totalSeconds);
    }

}

function isTimeup(remainingTime) {
    let isTimeup = false;
    if (remainingTime <= 0) {
        isTimeup = true;
    }
    return isTimeup;
}

function startTimer(totalSeconds) {

    clearInterval(countdown);
    countdown = setInterval(() => {
        if (isTimeup(totalSeconds)) {
            clearInterval(countdown);
            timerDisplay.textContent = "TIME UP!";
            return;
        }
        
        hours = Math.floor(totalSeconds / 3600);
        let remainingHours = totalSeconds % 3600;
        minutes = Math.floor(remainingHours / 60);
        seconds = remainingHours % 60;

        timerDisplay.textContent = `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
        totalSeconds--;

    }, 1000);
}

function resetTimer() {
    clearInterval(countdown);
    timerDisplay.textContent = "00:00:00";
    hoursInput.value = "";
    minutesInput.value = "";
    secondsInput.value = "";
}

