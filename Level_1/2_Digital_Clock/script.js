const clockBtn = document.getElementById('clock-btn')
const stopwatchBtn = document.getElementById('stopwatch-btn')
const clockDiv = document.getElementById('clock');
const stopwatchdiv = document.getElementById('stopwatch');
const stopwatchTime = document.getElementById('stopwatch-time');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
const lapDiv = document.getElementById('lap-div');
const lapBtn = document.getElementById('lap-btn');
const resetLapsBtn = document.getElementById('clear-laps-btn');
const lapsContainer = document.getElementById('laps-container');

let currentView = "clock";
let laps = [];
let elapsedSeconds = 0;

const toggleView = (view) => {
    if (view !== currentView) {
        clockDiv.classList.toggle("hidden");
        stopwatchdiv.classList.toggle('hidden');
        currentView = view;
        clockBtn.classList.toggle("btn-bg");
        stopwatchBtn.classList.toggle("btn-bg");
    }
}
const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    clockDiv.textContent = `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;
}

const updateStopwatchTime = () => {

    const hours = Math.floor(elapsedSeconds / 3600);
    const minutes = Math.floor((elapsedSeconds % 3600) / 60);
    const seconds = elapsedSeconds % 60;

    stopwatchTime.textContent =
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;
}

let timer = null;

const startTimer = () => {
    if (timer !== null) return;

    if(elapsedSeconds == 0) {
        elapsedSeconds++;
        updateStopwatchTime();
    }
    lapDiv.classList.remove("hidden");
    timer = setInterval(() => {
        elapsedSeconds++;
        updateStopwatchTime();
    }, 1000);
}
const stopTimer = () => {
    clearInterval(timer);
    timer = null;
    updateStopwatchTime();
}

const resetTimer = () => {
    elapsedSeconds = 0;
    stopTimer();

    laps = [];
    showLap();

    lapDiv.classList.add("hidden");
    resetLapsBtn.classList.add("hidden");
}

const showLap = () => {
    lapsContainer.innerHTML = '';
    laps.forEach(lap => {
        const p = document.createElement('p');
        p.textContent = lap;
        lapsContainer.appendChild(p);
    });

}
const addLap = () => {
    if (timer === null) return;

    const hours = Math.floor(elapsedSeconds / 3600);
    const minutes = Math.floor((elapsedSeconds % 3600) / 60);
    const seconds = elapsedSeconds % 60;

    let currentLap =
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;

    laps.unshift(currentLap);

    if (laps.length === 1) resetLapsBtn.classList.remove("hidden");
    showLap();
}

const resetLap = () => {
    laps = [];
    showLap();
    resetLapsBtn.classList.add("hidden");
}

getCurrentTime();
setInterval(getCurrentTime, 1000);
updateStopwatchTime();

clockBtn.addEventListener('click', () => { toggleView('clock'); });

stopwatchBtn.addEventListener('click', () => {
    toggleView('stopwatch');
    updateStopwatchTime();
})

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', addLap);
resetLapsBtn.addEventListener('click', resetLap);